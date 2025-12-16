import React from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'

const FormikLogin = () => {
    const formik = useFormik({
        initialValues: {
            username: "",
            password: ""
        }, 
        onSubmit: (value) => { 
            console.log(value)
        }, 
        validationSchema: Yup.object({
            username: Yup.string().required().max(15, "You should be enter max 5 charecter").min(3, "you should be use min 3 character"),
            password: Yup.string().required().max(20, "you should ve add max 8 value").min(8, "you should be use min 5 value")
        })
    })
    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="usrname">Username</label>
                <input
                    type="text"
                    id="username"
                    name='username'
                    value={formik.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.username && formik.errors.username ? formik.errors.username : null}
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formik.Password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password ? formik.errors.password : null}
                <button type="submit">submit</button>
            </form>
        </div>
    )
}

export default FormikLogin