const chai = require('chai');
const assert = chai.assert;
const Translator = require('../components/translator.js');
let translator = new Translator();

suite('Unit Tests', () => {
    suite('To British English', () => {
        test('Mangoes are my favorite fruit.', (done) => {
            assert.include(translator.translate('Mangoes are my favorite fruit.', 'american-to-british'), 'favourite');
            done();
        });
        test('I ate yogurt for breakfast.', (done) => {
            assert.include(translator.translate('I ate yogurt for breakfast.', 'american-to-british'), 'yoghurt');
            done();
        });
        test("We had a party at my friend's condo.", (done) => {
            assert.include(translator.translate("We had a party at my friend's condo.", 'american-to-british'), 'flat');
            done();
        });
        test('Can you toss this in the trashcan for me?', (done) => {
            assert.include(translator.translate('Can you toss this in the trashcan for me?', 'american-to-british'), 'bin');
            done();
        });
        test('The parking lot was full.', (done) => {
            assert.include(translator.translate('The parking lot was full.', 'american-to-british'), 'car park');
            done();
        });
        test('Like a high tech Rube Goldberg machine.', (done) => {
            assert.include(translator.translate('Like a high tech Rube Goldberg machine.', 'american-to-british'), 'Heath Robinson device');
            done();
        });
        test('To play hooky means to skip class or work.', (done) => {
            assert.include(translator.translate('To play hooky means to skip class or work.', 'american-to-british'), 'bunk off');
            done();
        });

        test('No Mr. Bond, I expect you to die.', (done) => {
            assert.include(translator.translate('No Mr. Bond, I expect you to die.', 'american-to-british'), 'Mr</span> Bond');
            done();
        });

        test('Dr. Grosh will see you now.', (done) => {
            assert.include(translator.translate('Dr. Grosh will see you now.', 'american-to-british'), 'Dr</span> Grosh');
            done();
        });
        test('Lunch is at 12:15 today.', (done) => {
            assert.include(translator.translate('Lunch is at 12:15 today.', 'american-to-british'), '12.15');
            done();
        });
    });

    suite('To American English', () => {
        test('We watched the footie match for a while.', (done) => {
            assert.include(translator.translate('We watched the footie match for a while.', 'british-to-american'), 'soccer');
            done();
        });
        test('Paracetamol takes up to an hour to work.', (done) => {
            assert.include(translator.translate('Paracetamol takes up to an hour to work.', 'british-to-american'), 'Tylenol');
            done();
        });
        test('First, caramelise the onions.', (done) => {
            assert.include(translator.translate('First, caramelise the onions.', 'british-to-american'), 'caramelize');
            done();
        });
        test('I spent the bank holiday at the funfair.', (done) => {
            assert.include(translator.translate('I spent the bank holiday at the funfair.', 'british-to-american'), 'public holiday');
            assert.include(translator.translate('I spent the bank holiday at the funfair.', 'british-to-american'), 'carnival');
            done();
        });
        test('I had a bicky then went to the chippy.', (done) => {
            assert.include(translator.translate('I had a bicky then went to the chippy.', 'british-to-american'), 'cookie');
            assert.include(translator.translate('I had a bicky then went to the chippy.', 'british-to-american'), 'fish-and-chip shop');
            done();
        });
        test("I've just got bits and bobs in my bum bag.", (done) => {
            assert.include(translator.translate("I've just got bits and bobs in my bum bag.", 'british-to-american'), 'odds and ends');
            assert.include(translator.translate("I've just got bits and bobs in my bum bag.", 'british-to-american'), 'fanny pack');
            done();
        });
        test('The car boot sale at Boxted Airfield was called off.', (done) => {
            assert.include(translator.translate('The car boot sale at Boxted Airfield was called off.', 'british-to-american'), 'swap meet');
            done();
        });
        test('Have you met Mrs Kalyani?', (done) => {
            assert.include(translator.translate('Have you met Mrs Kalyani?', 'british-to-american'), 'Mrs.');
            done();
        });
        test("Prof Joyner of King's College, London.", (done) => {
            assert.include(translator.translate("Prof Joyner of King's College, London.", 'british-to-american'), 'Prof.');
            done();
        });
        test('Tea time is usually around 4 or 4.30.', (done) => {
            assert.include(translator.translate('Tea time is usually around 4 or 4.30.', 'british-to-american'), '4:30');
            done();
        });
    });

    suite('Highlighting', () => {
        test('Highlight Mangoes are my favorite fruit.', (done) => {
            assert.include(translator.translate('Mangoes are my favorite fruit.', 'american-to-british'), '<span class="highlight">favourite</span>');
            done();
        });
        test('Highlight I ate yogurt for breakfast.', (done) => {
            assert.include(translator.translate('I ate yogurt for breakfast.', 'american-to-british'), '<span class="highlight">yoghurt</span>');
            done();
        });
        test('Highlight We watched the footie match for a while.', (done) => {
            assert.include(translator.translate('We watched the footie match for a while.', 'british-to-american'), '<span class="highlight">soccer</span>');
            done();
        });
        test('Highlight Paracetamol takes up to an hour to work.', (done) => {
            assert.include(translator.translate('Paracetamol takes up to an hour to work.', 'british-to-american'), '<span class="highlight">Tylenol</span>');
            done();
        });
    });
});