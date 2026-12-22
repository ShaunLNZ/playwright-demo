import { expect } from '@playwright/test';

//takes two arrays of strings or numbers and compares them for equality, logging any differences as soft assertions
//also checks that the lengths of the arrays are equal, and logs a soft assertion if they are not
export const verifyResults = function(displayedResults: (string |number)[], expectedResults: (string |number)[], description = 'Results') {
    expect.soft(
        displayedResults.length,
        `${description}: number of entries does not match. Expected ${expectedResults.length}, received ${displayedResults.length}.`,
    ).toBe(expectedResults.length);
    //If there is actually a problem with too few results being displayed
    //just check what we have left is correct
    const comparisonLength = Math.min(displayedResults.length, expectedResults.length);

    for (let index = 0; index < comparisonLength; index++) {
        const displayedValue = displayedResults[index];
        const expectedValue = expectedResults[index];
        expect.soft(
            displayedValue,
            `${description}: entry at position ${index + 1} does not match. Expected ${JSON.stringify(expectedValue)}, received ${JSON.stringify(displayedValue)}.`,
        ).toEqual(expectedValue);

    }
}