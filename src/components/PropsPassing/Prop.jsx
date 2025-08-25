/* eslint-disable react-refresh/only-export-components */


const Prop = ({name}) => {
  return (
    <div>
      <h2> Hello {name} </h2>
    </div>
  )
}

function Parent() {
  return <Prop name={'Saim'} />
}

export default Parent
