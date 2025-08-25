import { useState } from "react"


const Form = () => {

  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('submitted', name)
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your text"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form