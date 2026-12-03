import { Button } from '../components.tsx'
import type { LedgerTransaction } from '../finance/types.ts'
import { CATEGORIES } from '../finance/categories.ts'

type TransactionsPageProps = {
    transactions: LedgerTransaction[]
    onClose: () => void
    onConfirm: () => void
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

                                <select name={`category-${transaction.external_id}`} defaultValue={transaction.category}>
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

                <Button variant="primary" onClick={onConfirm}>Confirm Import</Button>
                <Button variant="secondary" onClick={onClose}>Close</Button>


            </div>

    </section>
    
    </div>)}
