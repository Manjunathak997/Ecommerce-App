import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import AdminNavbar from '../components/AdminNavbar'
import AdminSidebar from '../components/AdminSidebar'
import AdminAdd from '../pages/AdminAdd'
import AdminList from '../pages/AdminList'
import AdminOrders from '../pages/AdminOrders'
import AdminLogin from '../components/AdminLogin'

const AdminLayout = () => {
  const { adminToken, setAdminToken } = useContext(ShopContext)

  if (adminToken === '') {
    return <AdminLogin setToken={setAdminToken} />
  }

  return (
    <div className='bg-gray-50 min-h-screen'>
      <AdminNavbar setToken={setAdminToken} />
      <hr />
      <div className='flex w-full'>
        <AdminSidebar />
        <div className='admin-content w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base'>
          <Routes>
            <Route index element={<Navigate to='add' replace />} />
            <Route path='add' element={<AdminAdd token={adminToken} />} />
            <Route path='list' element={<AdminList token={adminToken} />} />
            <Route path='orders' element={<AdminOrders token={adminToken} />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
