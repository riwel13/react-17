import css from "./Filter.module.css";

function Filter ({onFilter}) {

//     handleChange = (e) => {
//     console.log(e.target.name);
//     this.props.onFilter(e.target.name, e.target.value);
// // this.props.handleFilter()
//   };



    return (
        <div className={css.div}>
        <h2 className={css.h2}>FILTER</h2>
      <input className={css.input} type="text" name="filter" onChange={onFilter}/>
    </div>
    );
  
}

export default Filter;
