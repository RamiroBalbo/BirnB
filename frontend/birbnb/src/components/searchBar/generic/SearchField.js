function SearchField({ label, children, ...inputProps }) {
  return (
    <div className="search-field">
      <label>{label}</label>
      {children ? (
        children
      ) : (
        <input {...inputProps} />
      )}
    </div>
  );
}

export default SearchField;