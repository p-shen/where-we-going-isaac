import test from 'node:test';
import assert from 'node:assert/strict';
import { createPicker } from '../src/lib/adventure-picker.mjs';
const items = [{id:'a',halfDay:true},{id:'b',halfDay:true},{id:'c',halfDay:false}];
test('half days exclude full-day-only trips and exhaust before repeating',()=>{
 const pick=createPicker(items,()=>0);
 const first=pick('half'); const second=pick('half');
 assert.notEqual(first.id,second.id);
 assert.ok(first.halfDay && second.halfDay);
 assert.notEqual(pick('half').id,second.id);
});
test('full day excludes half-day outings and cycles its own pool',()=>{
 const pick=createPicker([...items,{id:'d',halfDay:false}],()=>0);
 assert.equal(pick('full').id,'c');
 assert.equal(pick('half').halfDay,true);
 assert.equal(pick('full').id,'d');
 assert.equal(pick('full').id,'c');
});
test('empty and singleton pools are safe',()=>{
 assert.equal(createPicker([])('half'),null);
 const pick=createPicker([items[0]]);
 assert.equal(pick('full'),null);
 assert.equal(pick('half').id,'a'); assert.equal(pick('half').id,'a');
});

const categorized = [
 {id:'park-a',halfDay:true,category:'Parks & playgrounds'},
 {id:'park-b',halfDay:true,category:'Parks & playgrounds'},
 {id:'park-full',halfDay:false,category:'Parks & playgrounds'},
 {id:'museum',halfDay:true,category:'Museums & aquariums'},
];
test('category and duration both restrict picks, including empty and singleton matches',()=>{
 const pick=createPicker(categorized,()=>0);
 assert.equal(pick('half','Museums & aquariums').id,'museum');
 assert.equal(pick('full','Museums & aquariums'),null);
 assert.equal(pick('half','Unknown category'),null);
 assert.equal(pick('full','Parks & playgrounds').id,'park-full');
 assert.equal(pick('full','Parks & playgrounds').id,'park-full');
});
test('category switches retain seen outings and exhaust matching outings before repeating',()=>{
 const pick=createPicker(categorized,()=>0);
 assert.equal(pick('half','Parks & playgrounds').id,'park-a');
 assert.equal(pick('half','Museums & aquariums').id,'museum');
 assert.equal(pick('half','Parks & playgrounds').id,'park-b');
 assert.equal(pick('half','Parks & playgrounds').id,'park-a');
 assert.equal(pick('half').id,'park-b');
 assert.equal(pick('half').id,'park-a');
});
test('any category includes the entire selected duration without repeats',()=>{
 const pick=createPicker(categorized,()=>0);
 assert.deepEqual(new Set(Array.from({length:3},()=>pick('half','').id)),new Set(['park-a','park-b','museum']));
 assert.equal(pick('full','').id,'park-full');
});
test('multiple categories form one pool and exclude unselected categories and other durations',()=>{
 const pick=createPicker([...categorized,{id:'coast',halfDay:true,category:'Beaches & coast'}],()=>0);
 const selection=['Parks & playgrounds','Museums & aquariums'];
 assert.deepEqual(new Set(Array.from({length:3},()=>pick('half',selection).id)),new Set(['park-a','park-b','museum']));
 assert.equal(pick('full',selection).id,'park-full');
 assert.equal(pick('full',['Museums & aquariums']),null);
});
test('an empty selection allows any category and changing selections retains seen outings',()=>{
 const pick=createPicker(categorized,()=>0);
 assert.equal(pick('half',['Parks & playgrounds']).id,'park-a');
 assert.equal(pick('half',['Parks & playgrounds','Museums & aquariums']).id,'park-b');
 assert.equal(pick('half',[]).id,'museum');
});

import { readFileSync } from 'node:fs';
test('collection has 100 distinct sourced entries and both outing lengths',()=>{
 const data=JSON.parse(readFileSync(new URL('../src/data/adventures.json',import.meta.url),'utf8'));
 assert.ok(data.length >= 100);
 assert.equal(new Set(data.map(x=>x.name.toLowerCase())).size,data.length);
 assert.equal(new Set(data.map(x=>x.id)).size,data.length);
 for(const item of data){
  for(const key of ['id','name','city','category','description','toddler','prep','map','url']) assert.ok(typeof item[key]==='string' && item[key].length>0);
  assert.equal(typeof item.halfDay,'boolean'); assert.equal(new URL(item.url).protocol,'https:');
 }
 assert.ok(data.some(x=>x.halfDay)); assert.ok(data.filter(x=>!x.halfDay).length >= 20);
});
test('built homepage has noindex and repository-relative assets',()=>{
 const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
 assert.match(html,/name="robots" content="noindex, nofollow"/);
 assert.match(html,/src="\/where-we-going-isaac\/img\/isaac-logo-96.png"/);
 assert.doesNotMatch(html,/nextmotionai.com/);
});
