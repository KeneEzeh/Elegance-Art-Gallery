/* eslint-disable @typescript-eslint/no-unused-vars */
import { styled } from "styled-components";
// import { BiSolidCameraPlus } from "react-icons/bi";
import { ChangeEvent, FormEvent, useState } from "react";
import axios from "../../Service/axios";
import BeatLoader from "react-spinners/BeatLoader";
// import { useNavigate } from "react-router-dom";
import  avatar  from "../../assets/avatar.png";
import { string } from "@hapi/joi";
import { toast } from "react-toastify";

export type EditProfile = {
  firstname: string;
  surname: string;
  birthday: string;
  email: string;
  phoneNumber: number;
  address: string;
  state: string;
  zipcode: number;
  profilePic: string;
};


const PersonalDetails = () => {
//   const navigate = useNavigate();
  const initialFormData: EditProfile = {
    firstname: "",
    surname: "",
    birthday: "",
    email: "",
    phoneNumber: 0,
    address: "",
    state: "",
    zipcode: 0,
    profilePic: ""
  };
  
  const [editForm, setEditForm] = useState<EditProfile>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [profilePic, setProfilePic] = useState("");
  const [imageError, setImageError] = useState("")
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [error, setError] = useState("");
  console.log("heyyyyy")
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fileUpload = async (e:any) => {
    const file = e.target.files[0];
    console.log(file)
    const formData = new FormData();
    formData.append("image", file);
    console.log(file, formData)
    const config = {
        headers: {
            "content-type": "multipart/form-data",
        }
    };
    // const images = {
    //     image: file,
    // };
      
    try {
        const res = await axios.patch("/users/update/image", formData, config);
        setProfilePic(res.data.imageUrl);
        setEditForm((prev) => ({ ...prev, profilePic: res.data.imageUrl }));
        console.log(res.data)
    }catch (error:any) {
        console.log(error)
        if(error.response.status === 500){
          setError("Something went wrong");
        } else {
            setImageError(error.response?.data?.error)
        } 
    }
  };

 
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(!loading);
      const data = await axios.post("/users/update", editForm);
      if (data.status === 201) {
        toast.success(data.data.message);
        setLoading(!loading);
        navigate("/users/update");
        console.log("User Created Successfully");
      }
    } catch (err) {
      setLoading(!loading);
      toast.error("An error occurred");
      console.log(err.response?.data?.error);
    }
  };

//   const onSubmit = () => {
//     console.log("form")
//   }
//   const onSubmit = (e: FormEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     console.log(editForm);
//     try {
//       setLoading(!loading);
//       const data = axios
//         .post("/users/update", editForm)
//         .then((res) => {
//           const response = res.data;
//           if (res.status == 201) {
//             toast.success(res.data.message);
//             setLoading(!loading);
//             navigate("/users/update");

//             console.log(
//               "User Created Successfuly, Check your email to activate your account"
//             );
//           }
//         })
//         .catch((err) => {
//           setLoading(!loading);
//           toast.error(err.response.data.error);
//           console.log(err.response.data.error);
//         });
//     } catch (err) {
//       console.log(err);
//     }
//   };

  return (
    <Details>
      <Pd>
        <h2>Edit your Profile</h2>
        <form>
          <Form>
            <div className="sur">
              <label htmlFor="surname">Surname</label>
              <input
                type="text"
                placeholder="Fatogun"
                value={editForm.surname}
                onChange={handleChange}
                name="surname"
              />
            </div>
            <div className="sur">
              <label htmlFor="firstname">Firstname</label>
              <input
                type="text"
                placeholder="Ayomide"
                value={editForm.firstname}
                onChange={handleChange}
                name="firstname"
              />
            </div>
            <div className="sur">
              <label htmlFor="birthday">BirthDay</label>
              <input
                type="date"
                placeholder="05/01/2000"
                value={editForm.birthday}
                onChange={handleChange}
                name="birthday"
              />
            </div>
            <div className="sur">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                placeholder="ayomidefatogun@gmail.com"
                value={editForm.email}
                onChange={handleChange}
                name="email"
              />
            </div>
            <div className="sur">
              <label htmlFor="phonenumber">Phone Number</label>
              <input
                type="tel"
                placeholder="+2348011111111"
                value={editForm.phoneNumber}
                onChange={handleChange}
                name="phoneNumber"
              />
            </div>
            <div className="sur">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                placeholder="address"
                value={editForm.address}
                onChange={handleChange}
                name="address"
              />
            </div>
            <div className="sur">
              <label htmlFor="state">State</label>
              <input
                type="text"
                placeholder="Lagos"
                value={editForm.state}
                onChange={handleChange}
                name="state"
              />
            </div>
            <div className="sur">
              <label htmlFor="zipcode">Zip Code</label>
              <input
                type="number"
                placeholder="104567"
                value={editForm.zipcode}
                onChange={handleChange}
                name="zipcode"
              />
            </div>
          </Form>
          <button className="butt" onClick={onsubmit}>
            <BeatLoader
              color="#fff"
              loading={loading}
              size={20}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
            <p>Save Changes</p>
          </button>
        </form>
      </Pd>
      <Cardcontain>
        <img src={profilePic === "" ? avatar : profilePic} alt="avatar" 
         sizes="20" 
         style={{width: "250px", height: "200px", alignSelf: "center"}}
        />
         <div id="ava">
        <input
          type="fill"
          placeholder="Change Avater"
          onChange={(e) => fileUpload(e)}
        />
        <a href="" id="del">
          Delete
        </a>
        </div>
      </Cardcontain>
    </Details>
  );
};

export default PersonalDetails;

const Details = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: space-evenly;
  margin-right: 50px;

  .h2 {
    font-family: "Montserrat Alternates";
  }

  .sur {
    display: flex;
    flex-direction: column;
    margin-top: 8px;
  }

  input {
    font-size: 12px;
    font-weight: 250;
    line-height: 18px;
    letter-spacing: 0em;
    width: 100%;
    height: 40px;
    top: 20px;
    padding: 12px, 16px, 12px, 16px;
    border-radius: 8px;
    border: 1px;
    gap: 10px;
    /* background: #aef7ff; */
    border: 1px solid rgb(199, 227, 240);

    /* element.style {
    width: 70%;
} */

    @media screen and (max-width: 600px) {
      width: 100%;
      margin: auto;
    }
  }

  

  .label {
    font-family: "Montserrat";
    font-weight: 400px;
  }

  .butt {
    background-color: #0000cd;
    text-decoration: none;
    color: white;
    border-radius: 16px;
    padding-top: 10px;
    height: 40px;
    width: 400px;
    text-align: center;
    cursor: pointer;
  }
`;
const Pd = styled.div`
  display: flex;
  flex-direction: column;
  left: 10px;
  margin-right: 50px;
`;
const Form = styled.div`
  margin-bottom: 10px;
`;
const Cardcontain = styled.div`
  display: flex;
  flex-direction: column;
 border: 1px solid #ccc;
  border-radius: 5px;
  overflow: hidden;
  cursor: pointer;
  height: 285px;
  width: 259px;
  margin-top: 30px;

  @media screen and (max-width: 600px) {
    position: top;
  }


  .img {
    margin-top: 10px;
    width: 249%;
    height: 176px;
    object-fit: cover;
  }

  a {
    text-decoration: none;
    text-align: center;
    color: black;
    margin-top: 10px;
    cursor: pointer;
  }
  .input {
    display: flex;
    text-align: center;
    width: 100px;
    border: 20px;
    border-radius: 10px;
  }
  #del {
    color: red;
  }
  #ava{
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 2px;
  }
`;
