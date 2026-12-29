import {test} from 'node:test';import assert from 'node:assert/strict';
import {normaliseUpdateState,createUpdateController} from '../web/app/updates.js';
test('normalizes native state without accepting arbitrary action URLs or markup',()=>{const s=normaliseUpdateState({status:'unknown',progress:200,installedVersion:'0.2.1',latestVersion:'<script>',available:true,autoCheck:false,url:'https://evil.test/update.apk'});assert.equal(s.status,'idle');assert.equal(s.progress,100);assert.equal(s.latestVersion,'');assert.equal(s.autoCheck,false);assert.equal(s.url,undefined)});
test('browser and old Android versions have no fake update/installation support',()=>{const c=createUpdateController({native:{},target:{addEventListener(){}}});assert.equal(c.supported,false);assert.doesNotThrow(()=>c.check());assert.doesNotThrow(()=>c.install())});
test('native updates do not accept URLs from JavaScript and use native verified state',()=>{const calls=[];let listener;const native={getUpdateState:()=>JSON.stringify({status:'available',available:true,latestVersion:'0.2.2',installedVersion:'0.2.1'}),checkForUpdates:(...args)=>calls.push(['check',args]),downloadAndInstallUpdate:(...args)=>calls.push(['download',args]),resumeUpdateInstall:(...args)=>calls.push(['install',args]),setUpdateChecks:v=>calls.push(['auto',v])};const c=createUpdateController({native,target:{addEventListener(_event,fn){listener=fn}}});c.check();c.install();assert.deepEqual(calls,[['check',[]],['download',[]]]);listener({detail:{status:'ready',available:true,downloaded:true}});c.install();assert.deepEqual(calls.at(-1),['install',[]]);c.setAutoCheck(false);assert.equal(c.state.autoCheck,false)});
test('download UI accurately reflects progress and busy states',()=>{let listener;const c=createUpdateController({native:{getUpdateState:()=>'{"status":"idle"}',checkForUpdates(){}},target:{addEventListener(_event,fn){listener=fn}}});listener({detail:{status:'downloading',progress:35,available:true}});assert.equal(c.busy,true);assert.equal(c.state.progress,35);listener({detail:{status:'permission',progress:100,available:true,downloaded:true}});assert.equal(c.busy,false);assert.equal(c.state.downloaded,true)});

test('a lost download returns Continue installation to an explicit fresh download', () => {
  const calls = [];
  let notify;
  const native = {
    getUpdateState: () => JSON.stringify({status:'permission', available:true, downloaded:true}),
    checkForUpdates: () => calls.push('check'),
    resumeUpdateInstall: () => calls.push('resume'),
    downloadAndInstallUpdate: () => calls.push('download')
  };
  const controller = createUpdateController({
    native, target: {addEventListener(name, handler) { notify = handler; }}
  });
  controller.install();
  notify({detail:{status:'error', available:true, downloaded:false, progress:0}});
  assert.equal(controller.busy, false);
  assert.deepEqual(calls, ['resume']);
  controller.install();
  assert.deepEqual(calls, ['resume', 'download']);
  notify({detail:{status:'ready', available:true, downloaded:true}});
  controller.install();
  assert.deepEqual(calls, ['resume', 'download', 'resume']);
});
