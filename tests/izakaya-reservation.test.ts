import assert from "node:assert/strict";
import test from "node:test";
import { changeReservationStatus, createReservation, validateReservation, type ReservationInput } from "../lib/izakaya-reservation.ts";

const now=new Date(2026,8,25,12,0);
const valid:ReservationInput={date:"2026-10-01",time:"18:30",name:"山田 太郎",email:"demo@example.com",phone:"090-0000-0000",partySize:3,course:"席のみ",notes:""};

test("valid reservation creates a new-status record",()=>{
  assert.deepEqual(validateReservation(valid,now),[]);
  const created=createReservation(valid,new Date("2026-09-25T00:00:00.000Z"));
  assert.equal(created.status,"new");
  assert.match(created.id,/^R-/);
});

test("invalid reservation reports required corrections",()=>{
  const errors=validateReservation({...valid,email:"bad",partySize:13},now);
  assert.ok(errors.length>=2);
});

test("admin can update a reservation status",()=>{
  const created=createReservation(valid);
  assert.equal(changeReservationStatus([created],created.id,"confirmed")[0].status,"confirmed");
});


test("past, closed and impossible dates are rejected",()=>{
  for(const date of ["2026-09-24","2026-09-27","2026-99-99","2026-02-30",""]) assert.equal(validateReservation({...valid,date},now).length,1,date);
});

test("same-day reservations must be later than now and use a listed time",()=>{
  const evening=new Date(2026,8,25,18,30);
  assert.equal(validateReservation({...valid,date:"2026-09-25",time:"18:30"},evening).length,1);
  assert.deepEqual(validateReservation({...valid,date:"2026-09-25",time:"19:00"},evening),[]);
  assert.equal(validateReservation({...valid,time:"99:99"},now).length,1);
});

test("party size must be a whole number",()=>{
  for(const partySize of [NaN,0,1.5,13]) assert.equal(validateReservation({...valid,partySize},now).length,1);
});
