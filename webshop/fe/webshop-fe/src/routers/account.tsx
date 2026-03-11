import { Route, Routes } from 'react-router-dom'
import AccountEdit from '../pages/account/account-edit.js'
import AccountView from '../pages/account/account-view.js'
import NotFound from '../pages/errors/not_found.js'

export default function AccountRouter() {
    return (
        <Routes>
            {/* <Route path="/account" element={<Account />} /> */}
            <Route path="/" element={<AccountView />} />
            <Route path="/edit" element={<AccountEdit />} />

            <Route path="/*" element={<NotFound />} />
        </Routes>
    )
}
