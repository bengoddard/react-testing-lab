import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../components/App';
import '@testing-library/jest-dom';

describe('Our app will', () => {
  test('add a new transaction to the frontend', async () => {
    global.setFetchResponse(global.baseTransactions);

    render(<App />);
    const user = userEvent.setup();

    // Wait for initial rows
    const startRows = await screen.findAllByTestId('transaction-item');
    const startLength = startRows.length;

    // Fill out the form (adjust placeholders if yours differ)
    await user.type(screen.getByPlaceholderText('Description'), 'Test deposit');
    await user.type(screen.getByPlaceholderText('Category'), 'Test category');
    await user.type(screen.getByPlaceholderText('Amount'), '123');

    await user.click(
      screen.getByRole('button', { name: /add transaction/i })
    );

    // After submit, there should be one more row
    const rows = await screen.findAllByTestId('transaction-item');
    expect(rows.length).toBe(startLength + 1);

  });

  test('send a POST request when a new transaction is submitted', async () => {
    global.setFetchResponse(global.baseTransactions);

    render(<App />);
    const user = userEvent.setup();

    // Ensure initial load finishes so the form is ready
    await screen.findAllByTestId('transaction-item');

    await user.type(screen.getByPlaceholderText('Description'), 'Another test');
    await user.type(screen.getByPlaceholderText('Category'), 'Misc');
    await user.type(screen.getByPlaceholderText('Amount'), '456');

    await user.click(
      screen.getByRole('button', { name: /add transaction/i })
    );

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:6001/transactions',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    );
  });
});