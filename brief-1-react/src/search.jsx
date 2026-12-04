import './search.css'
import { useState } from 'react'
import Filters from './filters.json'

function FilterItem({ name, onRemove }) {
    return (
        <div className="filterItem">
            <p>{name}</p>
            <button type="button" onClick={onRemove}>Remove Filter</button>
        </div>
    )
}


export default function Search() {
    const [terms, setTerms] = useState([])

    function HandleSearch(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const rawSearchText = formData.get('searchText')?.trim() ?? ''
        const searchText = rawSearchText.toLowerCase()
        const matchingTerms = Filters.filter((filter) =>
            searchText.includes(filter.toLowerCase())
        )

        setTerms(matchingTerms)
    }

    function removeTerm(termToRemove) {
        setTerms((currentTerms) =>
            currentTerms.filter((term) => term !== termToRemove)
        )
    }


    return (
    <div id="searchPage">
            <div id="searchBarSection">
                <div id="searchBarBox">
                    <form onSubmit={HandleSearch}>
                    <input name="searchText"id="searchBar"type="text" placeholder="What are you looking for?..." />
                    </form>
                </div>
                <div id="filters">
                    {terms.map((term) => (
                        <FilterItem
                            key={term}
                            name={term}
                            onRemove={() => removeTerm(term)}
                        />
                    ))}
                </div>
            </div>

            <hr id="searchBarDivider" />
    </div>
)
}