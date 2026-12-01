import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {

    const navigate = useNavigate();

    const handleSubmit = (e)=>{
        e.preventDefault();
        // Handle form submission logic here
        const formData = new FormData(e.target);
        axios.post("http://localhost:3000/create-post", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res)=>{
            console.log(res,"res")
            if(res?.status == 201){
                navigate("/Feed")
            }else{
                alert("Error creating post")
            }  
        }).catch((err)=>{
            console.log(err,"err")
            alert("Error creating post")
        })
    }
  return (
    <section className="create-post-section">
        <h1>Create Post</h1>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
            <input type ="file" name="image" accept="image/*"  required/>
            <input type="text" name="caption" placeholder="Caption" required />
            <button type="submit" >Submit</button>
        </form>
    </section>
  )
}

export default CreatePost