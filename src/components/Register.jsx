import React, { useEffect, useState } from 'react'
import "./Register.css";
const Register = () => {

  const [user, setUser] = useState({});
  const [hobby, setHobby] = useState([]);
  const [list, setList] = useState([]);
  const [mount, setMount] = useState(false);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let newUser = JSON.parse(localStorage.getItem('list'))
    setList(newUser || []);
    setMount(true)
  }, [])

  useEffect(() => {
    if (mount) {
      localStorage.setItem('list', JSON.stringify(list))
    }
  }, [list])

  const cities = ['Navsari', 'Surat', 'Vapi', 'Valsad', 'Bharuch'];

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "hobby") {
      let newData = [...hobby];

      if (newData.includes(value)) {
        newData = newData.filter(val => val !== value);
      } else {
        newData.push(value);
      }
      value = newData;
      setHobby(value);
    }

    setUser({ ...user, [name]: value });
  }


  
  const validation = () => {
    let error = {};

   
    const usernameRegex = /^[A-Za-z ]{3,}$/;

    if (!user.username) {
      error.username = 'Username is Required.';
    } else if (!usernameRegex.test(user.username)) {
      error.username = 'Enter a valid username (only letters, min 3 chars).';
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!user.email) {
      error.email = 'Email is Required.';
    } else if (!emailRegex.test(user.email)) {
      error.email = 'Enter a valid email address.';
    }

    
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (!user.password) {
      error.password = 'Password is Required.';
    } else if (!passwordRegex.test(user.password)) {
      error.password = 'Password must be 6+ characters with letters & numbers.';
    }

    
    if (!user.gender) error.gender = 'Gender is Required.';

   
    if (hobby.length === 0) error.hobby = 'Select at least one hobby.';

   
    if (!user.city) error.city = 'City is Required.';


     if (!user.address) {
    error.address = 'Address is Required.';
  }

    setErrors(error);
    return Object.keys(error).length === 0;
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validation()) return;

    if (!editId) {
      setList([...list, { ...user, hobby: hobby, id: Date.now() }]);
    } else {
      let data = list.map((value) => {
        if (value.id === editId) {
          return { ...value, ...user, hobby: hobby };
        }
        return value;
      })
      setList(data);
      setEditId(null);
    }

    setUser({});
    setHobby([]);
  }


  const handleReset = () => {
    setUser({});
    setHobby([]);
  }


  const handleDelete = (id) => {
    let data = list.filter(val => val.id !== id);
    setList(data);
  }


  const handleEdit = (id) => {
    let newList = list.find(val => val.id === id);
    setUser(newList);
    setHobby(newList.hobby);
    setEditId(id);
  }


  return (
    <>
      <div className="container">
        <div className="row justify-content-center mt-3">
          <div className="col-md-6">
            <form onSubmit={handleSubmit} className='shadow bordered rounded p-3 mb-5'>
              <h2>Registration Form</h2>

              
              <div className="mb-3">
                <label className='form-label'>Username:</label>
                <input
                  type="text"
                  name="username"
                  onChange={handleChange}
                  value={user.username || ''}
                  className='form-control'
                />
                {errors.username && <span className='text-danger'>{errors.username}</span>}
              </div>

              
              <div className="mb-3">
                <label className='form-label'>Email:</label>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  value={user.email || ''}
                  className='form-control'
                />
                {errors.email && <span className='text-danger'>{errors.email}</span>}
              </div>

              
              <div className="mb-3">
                <label className='form-label'>Password:</label>
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  value={user.password || ''}
                  className='form-control'
                />
                {errors.password && <span className='text-danger'>{errors.password}</span>}
              </div>

             
              <div className="mb-3">
                <label className='form-label'>Gender:</label>

                <div className="form-check form-check-inline mx-2">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={user.gender === "male"}
                    onChange={handleChange}
                    className='form-check-input'
                  />
                  <label className='form-check-label'>Male</label>
                </div>

                <div className="form-check form-check-inline mx-2">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={user.gender === "female"}
                    onChange={handleChange}
                    className='form-check-input'
                  />
                  <label className='form-check-label'>Female</label>
                </div>

                {errors.gender && <span className='text-danger d-block'>{errors.gender}</span>}
              </div>

             
              <div className="mb-3">
                <label className='form-label'>Hobby:</label>

                <div className="form-check form-check-inline mx-2">
                  <input
                    type="checkbox"
                    name="hobby"
                    value="reading"
                    checked={hobby.includes("reading")}
                    onChange={handleChange}
                    className='form-check-input'
                  />
                  <label className='form-check-label'>Reading</label>
                </div>

                <div className="form-check form-check-inline mx-2">
                  <input
                    type="checkbox"
                    name="hobby"
                    value="coding"
                    checked={hobby.includes("coding")}
                    onChange={handleChange}
                    className='form-check-input'
                  />
                  <label className='form-check-label'>Coding</label>
                </div>

                <div className="form-check form-check-inline mx-2">
                  <input
                    type="checkbox"
                    name="hobby"
                    value="cricket"
                    checked={hobby.includes("cricket")}
                    onChange={handleChange}
                    className='form-check-input'
                  />
                  <label className='form-check-label'>Cricket</label>
                </div>

                {errors.hobby && <span className='text-danger d-block'>{errors.hobby}</span>}
              </div>

              
              <div className="mb-3">
                <label className='form-label'>City:</label>
                <select
                  className='form-select'
                  name='city'
                  value={user.city || ''}
                  onChange={handleChange}
                >
                  <option value="" disabled>--- select city ---</option>

                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>

                {errors.city && <span className='text-danger'>{errors.city}</span>}
              </div>

            
              <div className="mb-3">
                <label className='form-label'>Address:</label>
                <textarea
                  name="address"
                  onChange={handleChange}
                  value={user.address || ''}
                  className='form-control'
                  rows={4}
                ></textarea>
                {errors.address && <span className='text-danger'>{errors.address}</span>}
              </div>

              <button type="submit" className='btn btn-outline-primary me-3'>Submit</button>
              <button type="button" onClick={handleReset} className='btn btn-outline-secondary'>Reset</button>
            </form>
          </div>
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-md=10">
            <table className='table table-striped table-bordered table-hover text-center caption-top'>
              <caption><h2>User Data</h2></caption>

              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>Gender</th>
                  <th>Hobby</th>
                  <th>City</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {
                  list.length > 0 ?
                    list.map((val, index) => (
                      <tr key={val.id}>
                        <td>{index + 1}</td>
                        <td>{val.username}</td>
                        <td>{val.email}</td>
                        <td>{val.password}</td>
                        <td>{val.gender}</td>
                        <td>{val.hobby.join(', ')}</td>
                        <td>{val.city}</td>

                        <td>
                          {val.address && val.address.split(',').map((line, i) => (
                            <div key={i}>{line.trim()},</div>
                          ))}
                        </td>

                        <td>
                          <button className='btn btn-outline-danger me-3' onClick={() => handleDelete(val.id)}>Delete</button>
                          <button className='btn btn-outline-warning' onClick={() => handleEdit(val.id)}>Edit</button>
                        </td>
                      </tr>
                    ))
                    :
                    <tr>
                      <td colSpan={9}>Data Not Found.</td>
                    </tr>
                }
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register;
