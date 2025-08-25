

const Condition = () => {

  const isLogIn = true;
  return <div>{isLogIn ? <h2>Log in</h2> : <h2>Not Log in</h2>}</div>;
}

export default Condition