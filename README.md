
# Water Tank Problem

EverQuint Interview Assignment – Task 4

## Overview

An interactive web application that calculates
and visualizes water trapped between blocks
of different heights.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- SVG
- Node.js built-in test runner

No external dependencies are required.

## Features

- Custom block height input
- Input validation
- Trapped water calculation
- Combined block and water SVG visualization
- Water-only visualization
- Random block generation
- Reset to assignment example
- Responsive layout
- Automated algorithm tests

## How to Run

Clone or download the repository and open
index.html in a modern browser.

No backend server or npm installation is required.

On Windows:

    start index.html

## Run Automated Tests

Node.js 22 or a compatible version is recommended.

    npm test

## Example

Input:

    [0,4,0,0,0,6,0,6,4,0]

Output:

    18 Units

Water trapped per column:

    [0,0,4,4,4,0,6,0,0,0]

## Algorithm

The application uses the two-pointer technique.

Two pointers move inward from opposite ends
of the height array while tracking the maximum
boundary height encountered on each side.

Water trapped above each block is calculated
using the smaller boundary height minus the
current block height.

## Complexity

- Time complexity: O(n)
- Auxiliary space: O(1) for pointer calculation
- Output space: O(n) for per-column visualization

## Project Structure

    water-tank-problem/
    |-- index.html
    |-- style.css
    |-- script.js
    |-- water.js
    |-- water.test.js
    |-- package.json
    |-- README.md

## Assumptions and Limitations

- Block heights are non-negative integers.
- Each block has a width of one unit.
- The UI supports up to 100 columns.
- The UI limits block heights to 1000 units.
- These UI limits keep visualization manageable.

