import './search.css'
import { useState } from 'react'
import films from './films.json'

const filterFields = [
    'form',
    'genres',
    'year',
    'country',
    'filmingCountry',
    'storyLocation',
    'shootingFormat',
    'colour',
    'aspectRatio',
    'techniques',
    'themes',
    'editorialType',
]

function compileFilters(filmList) {
    return filterFields.reduce((filters, field) => {
        const values = filmList
            .flatMap((film) => Array.isArray(film[field]) ? film[field] : [film[field]])
            .filter((value) => value !== null && value !== undefined && String(value).trim() !== '')
            .map(String)

        filters[field] = [...new Set(values)].sort((first, second) =>
            field === 'year'
                ? Number(first) - Number(second)
                : first.localeCompare(second)
        )
        return filters
    }, {})
}

const filters = compileFilters(films)
const filterOptions = Object.values(filters).flat()

const filmPosters = import.meta.glob('./filmImages/images/*.svg', {
    eager: true,
    import: 'default',
})

function FilmCard({ film }) {
    const posterPath = `./filmImages/${film.poster}`
    const poster = filmPosters[posterPath]

    return (
        <article className="filmCard">
            <div className="filmCardInner">
                <div
                    className="filmCardFront"
                    style={{
                        backgroundImage: `linear-gradient(rgba(30, 30, 30, 0.15), rgba(30, 30, 30, 0.45)), url("${poster}")`,
                    }}
                    role="img"
                    aria-label={film.posterAlt}
                />
                <div className="filmCardBack">
                    <h2 className="filmCardTitle">{film.title}</h2>
                    <p>{film.year} · {film.form} · {film.genres?.join(', ') || 'Genre not listed'}</p>
                    <p className="filmCardDescription">{film.synopsis}</p>
                    <p><strong>Director IDs:</strong> {film.directorIds?.join(', ') || 'Not listed'}</p>
                    <p><strong>Aspect ratio:</strong> {film.aspectRatio || 'Not listed'}</p>
                    <p><strong>Techniques:</strong> {film.techniques?.join(', ') || 'Not listed'}</p>
                </div>
            </div>
        </article>
    )
}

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
        const matchingTerms = filterOptions.filter((filter) =>
            searchText.includes(filter.toLowerCase())
        )

        setTerms(matchingTerms)
    }

    function removeTerm(termToRemove) {
        setTerms((currentTerms) =>
            currentTerms.filter((term) => term !== termToRemove)
        )
    }

    const matchingFilms = films.filter((film) => {
        const searchableValues = [
            film.title,
            film.synopsis,
            film.directorIds,
            ...filterFields.map((field) => film[field]),
        ]
            .flatMap((value) => Array.isArray(value) ? value : [value])
            .filter((value) => value !== null && value !== undefined)
            .map((value) => String(value).toLowerCase())

        return terms.every((term) =>
            searchableValues.some((value) => value.includes(term.toLowerCase()))
        )
    })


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

            <div id="filmList">
                {terms.length === 0 ? (
                    <p>Search by film details such as Documentary, 2024, or Digital.</p>
                ) : matchingFilms.length > 0 ? (
                    matchingFilms.map((film) => (
                        <FilmCard key={film.id} film={film} />
                    ))
                ) : (
                    <p>No films match the selected search terms.</p>
                )}
            </div>
    </div>
)
}