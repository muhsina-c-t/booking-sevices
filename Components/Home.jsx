import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import Add from './Add';
import { deletUserAPI, getAllUsersAPI } from '../src/services/allAPI';

function Home() {
    const [searchKey, setSearchKey] = useState([])


    const [allUsers, setAllUsers] = useState({})
    console.log("allusers", allUsers);

    useEffect(() => {
        getAllusers()
    }, [searchKey])


    const getAllusers = async () => {
        try {
            const result = await getAllUsersAPI(searchKey)
            console.log(result);
            if (result.status == 200) {
                setAllUsers(result.data)
            }
            if (result.status == 401) {
                console.log(result.response.data);

            }

        }
        catch (err) {
            console.log(err);

        }
    }

    const deleteEmployee = async (id) => {
        try {
            const result = await deletUserAPI(id)
            console.log("del", result);
            // if(result.status == 200){
            //     getAllusers()
            //     alert("delete successfully")
            // }

        }
        catch (err) {
            console.log(err);

        }
    }


    return (
        <div className='container'>
            <h1 className='m-2 text-danger'>Servive Booking System:</h1>

            <div className='m-3'>        <input className='form-control w-50' type="text" placeholder='Search by name...' />
            </div>
            <Table striped bordered hover>
                <thead>
                    <tr className='text-primary'>
                        <th>Name</th>
                        <th>email</th>
                        <th>ServiceType</th>
                        <th>BookingDate</th>
                        <th>Status</th>
                        <th>amount</th>
                        <th>#</th>


                    </tr>
                </thead>
                {
                    allUsers?.length > 0 ?
                        <tbody>
                            {
                                allUsers.map(pro => (
                                    <tr>
                                        <td>{pro.name}</td>
                                        <td>{pro.email}</td>
                                        <td>{pro.type}</td>
                                        <td>{pro.bookingDate}</td>
                                        <td>{pro.status}</td>
                                        <td>{pro.amount}</td>
                                        <td><button onClick={() => { deleteEmployee(pro._id) }}>Delete</button></td>
                                        <td><button >Edit</button></td>


                                    </tr>

                                ))
                            }                </tbody>
                        :
                        <h3>no data</h3>
                }            </Table >
            <div className='m-3'>
                <div><Add getAllusers={getAllusers} /></div>
            </div>

        </div>
    )
}

export default Home