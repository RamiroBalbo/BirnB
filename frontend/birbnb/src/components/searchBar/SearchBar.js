import SearchButton from "./generic/SearchButton"
import SearchCheckboxes from "./SearchCheckboxes"
import SearchFields from "./SearchFields"
import "./SearchBar.css"

const SearchBar = () => (
    <section className="hero-search">
        <form className="compact-search-bar">
            <SearchFields/>
            <SearchCheckboxes/>
            <SearchButton/>
        </form>
    </section>
)

export default SearchBar