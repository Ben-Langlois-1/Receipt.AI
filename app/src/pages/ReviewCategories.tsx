import { useState } from 'react'
import { Button } from '../components.tsx'
import type { LedgerTransaction } from '../finance/types.ts'
import { CATEGORIES } from '../finance/categories.ts'

type TransactionsPageProps = {
    transactions: LedgerTransaction[]
    onClose: () => void
    onConfirm: (selectedCategories: Record<string, string>) => void
}


// import type { ImportResult } from '../finance/types'


// ensures correct datatypes are passed
// type ImportPreviewProps = {
//     filename: string
//     importResult: ImportResult
//     onClose: () => void
//     onConfirm: () => void
// }

export default function ReviewCategories ({ transactions, onClose, onConfirm }: TransactionsPageProps) {    
    const [selectedCategories, setSelectedCategories] = useState(
        () => new Map(transactions.map((transaction) => [transaction.external_id, transaction.category] as const)),
    )

    return (   

    <div className="review-category-overlay">

    <section 
        className="review-category" 
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-category-title">

        <h2 id="review-category-title">Review categories for {transactions.length}</h2>
        <p>Transactions: {transactions.length}</p>

            <table className="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Merchant</th>
                        <th>Amount</th>
                        <th>Category</th>
                    </tr>
                </thead>

                <tbody>
                    {transactions.map((transaction) => (
                        <tr key={transaction.external_id}>
                            <td>{transaction.date}</td>
                            <td>{transaction.description}</td>
                            <td>{transaction.amount.toFixed(2)}</td>
                            <td>

                                <select
                                    name={`category-${transaction.external_id}`}
                                    value={selectedCategories.get(transaction.external_id) ?? transaction.category}
                                    onChange={(event) => {
                                        const category = event.currentTarget.value
                                        setSelectedCategories((current) => {
                                            const updated = new Map(current)
                                            updated.set(transaction.external_id, category)
                                            return updated
                                        })
                                    }}
                                >
                                    {CATEGORIES.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                    ))}
                                </select>

                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="space-buttons">

                <Button
                    variant="primary"
                    onClick={() => onConfirm(Object.fromEntries(selectedCategories))}
                >
                    Confirm changes
                </Button>
                <Button variant="secondary" onClick={onClose}>Cancel</Button>

            </div>

    </section>
    
    </div>)}
