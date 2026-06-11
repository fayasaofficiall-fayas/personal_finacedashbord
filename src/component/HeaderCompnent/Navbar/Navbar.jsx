import './Navbar.css'
import { Search } from 'lucide-react'
import { PersonStanding } from 'lucide-react';
export function Navbar({ search }) {
    return (
        <div className='navbar-main-container'>
            <div style={{ display: 'flex', justifyContent: "center", alignItems: 'center', gap: "8px", color: "#005270" }}>
                <PersonStanding className='icon-person' />
                <h3 className='header-h3'>Personal Finance</h3>
            </div>
            <div className='navbar-search-section'>
                <Search className='icon-search' />
                <input onChange={(e) => search(e.target.value)} type="search" placeholder='search' className='input-search' />
            </div>
        </div>
    )
}