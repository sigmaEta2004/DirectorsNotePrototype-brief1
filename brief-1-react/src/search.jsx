import './search.css'

function FilterItem() {
    return (
        <div className="filterItem"><p>Filter</p><button>Remove Filter</button></div>
    )
}

export default function Search() {
    return (
    <div id="searchPage">
            <div id="searchBarSection">
                <div id="searchBarBox">
                    <input id="searchBar"type="text" placeholder="What are you looking for?..." />
                </div>
                <div id="filters">
                    <FilterItem />
                    <FilterItem />
                    <FilterItem />
                    <FilterItem />
                    <FilterItem />
                    <FilterItem />
                    <FilterItem />
                </div>
            </div>

            <hr id="searchBarDivider" />
    </div>
)
}