function Checkbox({ id, label }) {
  return (
    <div className="feature-checkbox">
      <input type="checkbox" id={id} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default Checkbox;