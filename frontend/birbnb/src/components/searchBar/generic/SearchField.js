function SearchField({ id,label, children, ...inputProps }) {
  return (
    <div className="search-field">
      <label>{label}</label>
      {children ? (
        children
      ) : (
        <input id={id} name={id} {...inputProps} />
      )}
    </div>
  );
}

export default SearchField;