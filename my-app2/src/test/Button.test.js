//button.test.js

import React from 'react';
import { render } from '@testing-library/react';
import Button from './Button';

test('renders button with correct label', () => {
    const { getByText } = render (<Button label="Click me" />);
    const buttonElement = getByText('Click me');
    expect(buttonElement).toBeThenDocument();
})