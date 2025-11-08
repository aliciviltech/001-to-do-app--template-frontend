import React, { useEffect, useState } from 'react'
import { deleteReq, getReq, postReq, putReq } from './api/axios'

const App = () => {

  const [displayTasks, setDisplayTasks] = useState([])

  const [input, setInput] = useState('')
  const handleInput = (e) => {
    setInput(e.target.value)
  }


  // =============== add task ==================
  const addTask = async () => {
    const newTask = {
      title: input,
      complete: false
    }
    try {
      const res = await postReq('/tasks/add-task', newTask)
      setDisplayTasks(res.data.allTasks)
      setInput('')
      console.log(res.data.allTasks)
    } catch (error) {
      console.log(error)
    }
  }



  // =============== get tasks ==================
  const getTasks = async () => {
    try {
      const res = await getReq('tasks/view-task')
      setDisplayTasks(res.data.allTasks)
      console.log(res.data.allTasks)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getTasks()
  }, [])

  // =============== delete task ==================
  const handleDelete = async (id) => {
    try {
      const res = await deleteReq(`/tasks/delete-task/${id}`)
      setDisplayTasks(res.data.allTasks)
      console.log(res.data.allTasks)
    } catch (error) {
      console.log(error)
    }
  }

  // ============== handle edit ================
  const [isEdit, setIsEdit] = useState(false);
  const [editTask, setEditTask] = useState({});
  const handleEdit = (task) => {
    setInput(task.title)
    setEditTask(task)
    setIsEdit(true)
  }

  // =============== update task ==================
  const updateTask = async () => {
    const updatedTask = {
      ...editTask,
      title: input,
    }
    try {
      const res = await putReq(`/tasks/update-task`, updatedTask)
      setDisplayTasks(res.data.allTasks)
      console.log(res.data.allTasks)
      setInput('')
      setIsEdit(false)
    } catch (error) {
      console.log(error)
    }
  }

  // =============== toggle complete task ==================
  const toggleComplete = async (task) => {
    const updatedTask = {
      ...task,
      complete: !task.complete
    }
    try {
      const res = await putReq(`/tasks/update-task`, updatedTask)
      setDisplayTasks(res.data.allTasks)
      console.log(res.data.allTasks)
    } catch (error) {
      console.log(error)
    }
  }




  // ====================== handle submit form =========================
  const handleSubmit = async (e) => {
    e.preventDefault()

    const submitter = e.nativeEvent.submitter;
    const value = submitter.value
    console.log(value)


    if (input.trim().length === 0) {
      alert('Enter a valid title')
      return
    }

    if (value === "Cancel") {
      setInput('')
      setIsEdit(false)
      return
    }

    if (isEdit) {
      updateTask()
      return
    }

    addTask()

  }


  return (
    <div className='flex flex-col gap-2 items-center justify-center'>
      <header className='text-center my-10 font-bold'>To Do App</header>

      <main className='flex flex-col gap-6'>

        {/* task add form */}
        <form action="" className='flex flex-col items-center gap-2 p-10 shadow-lg' onSubmit={handleSubmit}>
          <h1>Add Task</h1>
          <div className='flex gap-2'>
            <input type="text" value={input} onChange={handleInput} className='border border-blue-400 rounded-sm py-1 px-2' placeholder='Title' />
            {
              isEdit ?
                <div className='flex gap-1'>
                  <input type="submit" value="Update" className={`bg-gray-500 text-white  active:scale-[0.95] rounded-sm py-1 px-2`} />
                  <input type="submit" value="Cancel" className={`bg-gray-500 text-white  active:scale-[0.95] rounded-sm py-1 px-2`} />
                </div>
                :
                <input type="submit" value={'Add'} className={`bg-gray-500 text-white  active:scale-[0.95] rounded-sm py-1 px-2`} />
            }
          </div>
        </form>


        {/* task list */}
        <section className='max-w-100 bg-blue-200 shadow-md rounded-lg p-10'>
          <h1 className='mb-5 text-center font-bold'>All Tasks</h1>
          {
            displayTasks.length === 0 ?
              <p> ----- No tasks added -----</p>
              :
              <div className='flex flex-col gap-4 '>
                {
                  displayTasks.map((task, i) => (
                    <div key={task.id} className='flex gap-2 bg-white p-2 rounded-lg'>
                      <span>{i + 1}. </span>
                      <div className='flex flex-col gap-1'>
                        <div className={task.complete ? 'line-through opacity-50' : 'decoration-none'}>
                          {task.title}
                        </div>
                        <div className='flex gap-2 items-center'>
                          <button className='h-fit bg-red-500 text-white text-[12px] active:scale-[0.95] rounded-sm px-1 py-0' onClick={() => handleDelete(task.id)}>delete</button>
                          {
                            task.complete ?
                              <button className='h-fit bg-green-500 text-white text-[12px] active:scale-[0.95] rounded-sm px-1' onClick={() => toggleComplete(task)}>activate</button>
                              :
                              <button className='h-fit bg-orange-500 text-white text-[12px] active:scale-[0.95] rounded-sm px-1' onClick={() => toggleComplete(task)}>deactivate</button>
                          }
                          <button className='h-fit bg-blue-500 text-white text-[12px] active:scale-[0.95] rounded-sm px-1 py-0' onClick={() => handleEdit(task)}>Edit</button>
                        </div>
                      </div>

                    </div>
                  ))
                }
              </div>
          }
        </section>
      </main>

    </div>
  )
}

export default App