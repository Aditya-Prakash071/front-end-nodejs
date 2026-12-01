import { useState ,useEffect } from "react";
import axios from "axios";

const Feed = () => {
  const [post, setPost] = useState([]);



    useEffect(()=>{
    axios.get("http://localhost:3000/posts").then((res)=>{
        console.log(res,"res")
        if(res?.status == 200){
            setPost(res?.data?.posts)
        }else{
            console.log("Error fetching posts")
        }  
    })
    },[])

  return (
    <>
     <h1  className="heading">Feed</h1>
    <section className="feed-section">
      {post?.length > 0 ? (
        post.map((item, index) => (
          <div key={index} className="post-card">
            <img src={item?.image} alt="post" height={300} width={300} />
            <p>{item?.caption}</p>
          </div>
        ))
      ) : (
        <p>No posts available</p>
      )}
    </section>
    </>
  );
};

export default Feed;
