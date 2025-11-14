import React from 'react';
import { render, screen, within } from '@testing-library/react';
import App from '../../components/App';
import '@testing-library/jest-dom';

describe('Our app will', () => {
  test('displays all transactions on startup', async () => {
    global.setFetchResponse(global.baseTransactions)
    render(<App />);

    const rows = await screen.findAllByTestId("transaction-item");

    expect(rows.length).toBe(global.baseTransactions.length);
    global.baseTransactions.forEach((tx, index)=> {
        const row = rows[index];
        const utils = within(row);

        expect(utils.getByText(tx.date)).toBeInTheDocument();
        expect(utils.getByText(tx.description)).toBeInTheDocument();
        expect(utils.getByText(tx.category)).toBeInTheDocument();
        expect(utils.getByText(String(tx.amount))).toBeInTheDocument();
    });
  });
})