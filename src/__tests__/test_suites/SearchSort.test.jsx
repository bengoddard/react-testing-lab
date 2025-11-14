import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../components/App';
import '@testing-library/jest-dom';

describe('Our app will', () => {
  test('update visible transactions when the search input changes', async () => {
    // Use helper to mock initial GET /transactions
    global.setFetchResponse(global.baseTransactions);

    render(<App />);
    const user = userEvent.setup();

    // Wait for all base transactions to render
    const initialRows = await screen.findAllByTestId('transaction-item');
    const initialLength = initialRows.length;

    // We'll search by the description of the first transaction
    const searchTerm = global.baseTransactions[0].description;

    // Search input (we'll implement this placeholder in Search.jsx)
    const searchInput = screen.getByPlaceholderText(
      /search your recent transactions/i
    );

    // Type into the search box
    await user.type(searchInput, searchTerm);

    // After search, we should see a filtered list
    const filteredRows = await screen.findAllByTestId('transaction-item');

    // There should still be at least one row
    expect(filteredRows.length).toBeGreaterThan(0);
    // And usually less than or equal to the original count
    expect(filteredRows.length).toBeLessThanOrEqual(initialLength);

    // Every visible row's description should match the search term
    filteredRows.forEach((row) => {
      const utils = within(row);
      expect(utils.getByText(searchTerm)).toBeInTheDocument();
    });
  });
});
