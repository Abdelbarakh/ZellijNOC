import {test} from 'node:test';import assert from 'node:assert/strict';import {analyze} from '../web/engine.mjs';import {sample} from '../web/sample.mjs';import {selfLab} from '../app/probe.mjs';
test('availability and p95 from evidence',()=>{const r=analyze(sample);assert.equal(r.metrics[1][1],'80%');assert.equal(r.rows[0][3],'18.00')});
test('all down',()=>assert.equal(analyze({samples:[{service:'API',ok:false,ms:null}]}).rows[0][4],'DOWN'));
test('reject fabricated shape',()=>assert.throws(()=>analyze({samples:[{service:'API',ok:true,ms:-1}]})));
test('actual loopback open then closed TCP socket',async()=>{const r=await selfLab();assert.equal(r.samples[0].ok,true);assert.equal(r.samples[1].ok,false);assert.equal(analyze(r).metrics[1][1],'50%')});
