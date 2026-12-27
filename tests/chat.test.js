import test from 'node:test';
import assert from 'node:assert/strict';
import { createChat, findAnswer } from '../src/scripts/chat-logic.js';
import { isValidContact } from '../src/scripts/contact.js';
import { pages } from '../src/data/pages.js';
import { homeFaq, services, steps, works } from '../src/data/home.js';
import { job } from '../src/data/careers.js';
import { packages } from '../src/data/site.js';

const says = (r) => r.say.map((s) => s.text).join(' | ');
const one = (q) => says(createChat().reply(q));

test('answers typed questions before asking for anything', () => {
  const cases = [
    ['How much does a website cost?', /\$200.*\$350.*\$600.*\$60/s],
    ['How is pricing worked out for a website prototype and quote?', /\$200/],
    ['how much is a chatbot', /quote is free/],
    ['price for an online store', /\$600/],
    ['whats the monthly plan', /12-month minimum/],
    ['how much for an android app?', /\$1,500/],
    ['is the prototype really free?', /free/],
    ['how long does it take', /5\u201310 business days/],
    ['can I pay with ecocash?', /EcoCash/],
    ['do I need a deposit', /50% deposit/],
    ['Do you have any past clients I can see?', /don't have client stories/],
    ['do you do refunds?', /ask us on WhatsApp/],
    ['who pays for hosting?', /Hosting/],
    ['where are you based', /online/],
    ['do you offer support after launch?', /30 days/],
    ['can I speak to a human', /WhatsApp/],
    ['will I be on google?', /Google Business Profile/],
    ['are you hiring', /Sales Representatives/],
    ['is the sales rep job open', /15% on every sale/],
    ['what do you do', /websites/],
  ];
  for (const [q, re] of cases) { const a = one(q); assert.match(a, re, q + ' => ' + a); assert.doesNotMatch(a, /your name|number or email/, q); }
});

test('two questions at once get both answers', () => {
  const a = one('how much is it and how long does it take?');
  assert.match(a, /\$200/); assert.match(a, /5\u201310/);
});

test('does not guess when it does not know', () => assert.match(one('what is the capital of France?'), /rather not guess/));

test('collects details only once someone wants to start, then hands over', () => {
  const c = createChat();
  assert.match(says(c.reply('Get my free prototype')), /kind of business/);
  assert.match(says(c.reply('Fish farm')), /help you most/);
  assert.match(says(c.reply("Customers can't easily find us")), /website.*name/s);
  assert.match(says(c.reply('My name is Hope Price')), /Hope Price.*number or email/s);
  assert.match(says(c.reply('hello')), /complete phone number/);
  const r = c.reply('0771234567');
  const msg = decodeURIComponent(r.say[0].link.href);
  assert.match(msg, /^https:\/\/wa\.me\/263779044050\?text=/);
  for (const x of ['Hope Price', 'Fish farm', 'easily find us', '0771234567']) assert.ok(msg.includes(x), x);
});

test('a question in the middle is answered, then the same step is asked again', () => {
  const c = createChat(); c.reply('Get my free prototype'); c.reply('Bakery');
  c.reply('Not sure, just exploring');
  assert.match(says(c.reply('how much does it cost?')), /\$200.*What's your name/s);
  assert.equal(c.state.step, 'name'); assert.equal(c.state.name, '');
  c.reply('Tariro');
  assert.match(says(c.reply('do you take ecocash?')), /EcoCash.*number or email/s);
  assert.equal(c.state.step, 'contact');
});

test('uses the business it was told about', () => {
  const c = createChat();
  assert.match(says(c.reply('I need a website for my salon')), /help you most/);
  assert.equal(c.state.business, 'Salon, barber or beauty');
});

test('can be stopped', () => { const c = createChat(); c.reply('Get my free prototype'); c.reply('no thanks'); assert.equal(c.state.step, 'open'); });

test('contact check', () => {
  for (const ok of ['0771234567', '+263 77 123 4567', 'a@b.co']) assert.ok(isValidContact(ok), ok);
  for (const no of ['123', 'hello', 'a@b', '']) assert.ok(!isValidContact(no), no);
});

test('approved prices are unchanged', () => assert.deepEqual(packages.map((p) => [p.id, p.price, p.terms]), [
  ['starter', '$200', '50% deposit'], ['professional', '$350', '50% deposit'], ['ecommerce', '$600+', '40% deposit, 3 milestones'],
  ['care', '$60\u201385', '$0 deposit'], ['sprint', '$325', '50% deposit'], ['app', '$1,500+', '30%, 30%, 40% milestones']]));

test('no long dashes in the copy', () => assert.ok(!/\u2014/.test(JSON.stringify([pages, homeFaq, services, steps, works, job, packages]) + findAnswer('price').text)));

test('the chat never prints the phone number or email address', () => {
  for (const q of ['whats your number', 'can i talk to someone', 'email you', 'book a call', 'hello', 'do you take visa', 'what are your hours']) assert.doesNotMatch(one(q), /\+?\d{9,}|@|undefined/, q);
});
