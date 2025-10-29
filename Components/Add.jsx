import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addUsersAPI } from '../src/services/allAPI';


function Add({getAllusers}) {
        const [users,setusers]=useState({name:"",email:"", type:"",bookingDate:"", amount:""})
    console.log(users);

    // modal
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    

    const handleAddUsers=async()=>{
        const{name,email, type,bookingDate,amount}=users
        if(name&&email&&type&&bookingDate&&amount){
            try {
                const result=await addUsersAPI(users)
                console.log("result",result);
                            if(result.status == 200){
                setusers({name:"",email:"", type:"",bookingDate:"", amount:""})
                alert("successfully added")
                handleClose()
                getAllusers()
                
            }
            if(result.status == 406){
                alert("allready added")
                  handleClose()
            }
            if(result.status == 401){
                console.log(result.response.data);
                
            }

                
                
            } catch (err) {
                console.log(err);
                
            }
        }
        else{
            alert("enter field completely")
        }

    }
    return (
        <div>
            <button className='btn text-white bg-success ' onClick={handleShow}>Add</button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Please enter Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input onChange={(e)=>{setusers({...users,name:e.target.value})}} type="text" className='form-control mb-3' placeholder='enter your name' />

                    <input onChange={(e)=>{setusers({...users,email:e.target.value})}} type="email" className='form-control mb-3' placeholder='enter your email' />

                    <input onChange={(e)=>{setusers({...users,type:e.target.value})}} type="text" className='form-control mb-3' placeholder='enter your serviceType' />
                    <input onChange={(e)=>{setusers({...users,bookingDate:e.target.value})}} type="date" className='form-control mb-3' placeholder='enter your serviceType' />

                    <input onChange={(e)=>{setusers({...users,amount:e.target.value})}} type="text" className='form-control mb-3' placeholder='enter your amount' />

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary"  onClick={handleAddUsers}>
                    
                        Save 
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>

    )
}
export default Add