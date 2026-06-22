import { useQuery } from "@tanstack/react-query";

import { getCategory } from "../../services/admin";
import { useState } from "react";

function AddPost() {
  const { data } = useQuery(["get-categories"], getCategory);

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
    amount: null,
    images: null,
    city: "",
  });

  const changeHandler = (e) => {
    const name=e.target.name;
    if(name !=="images"){
        setForm({...form , [name]:e.target.value})

    } else{
        setForm({...form , [name]:e.target.files[0]})        


    }

};

  const addHandler = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onChange={changeHandler}>
      <h3> افزودن آگهی</h3>
      <label htmlFor="title">عنوان</label>
      <input type="text" name="title" id="title" />

      <label htmlFor="content">توضیحات</label>
      <textarea name="content" id="content" />

      <label htmlFor="amount">قیمت</label>
      <input type="text" name="amount" id="amount" />

      <label htmlFor="city">شهر</label>
      <input type="text" name="city" id="city" />

      <label htmlFor="category">دسته بندی</label>
      <select name="category" id="category">
        {data?.data.map((i) => (
          <option key={i._id} value={i._id}>
            {i.name}
          </option>
        ))}
      </select>

      <label htmlFor="images">عکس</label>
      <input type="file" name="images" id="images" />

      <button onClick={addHandler}>ایجاد</button>
    </form>
  );
}

export default AddPost;
