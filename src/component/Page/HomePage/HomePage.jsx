import './HomePage.css'
import uniqid from 'uniqid';
import { useContext, useMemo,  } from 'react'
import { IndianRupee, Landmark, TrendingDown, TrendingUp } from 'lucide-react';
import { ThemeContext } from '../../../context'
import { data, ServerRouter } from 'react-router-dom'
import { Navbar } from '../../HeaderCompnent/Navbar/Navbar'
import PieChartComponet from '../../HeaderCompnent/PieChart/pieChart.'
import BarCharted from '../../HeaderCompnent/BarCharted/barCharted';



const HomePage = () => {

    const {
        state,
        setState,
        datas,
        setDatas,
        search,
        setSearch,
        hidden,
        setHidden,
        edit,
        setEdit,
        error,
        setError
    } = useContext(ThemeContext)

    const id = uniqid()
    // const inputRef = useRef() ///React oru ref object create cheyyunnu.
    
    const onIncome = (e) => {
        setState({ ...state, income: e.target.value })
    }

    const onAmount = (e) => {
        setState({ ...state, amount: e.target.value })
    }
    const onTitle = (e) => {
        setState({ ...state, title: e.target.value })
    }
    const onDate = (e) => {
        setState({ ...state, date: e.target.value })
    }

    //Store inCome
    const totalIncome = useMemo(() => {
        return datas.reduce((sum, item) => {
            return sum + Number(item.income || 0);
        }, 0);
    }, [datas])

    //Expense amount
    const totalExpense = useMemo(() => {
        return datas.reduce((sum, item) => {
            return sum + Number(item.amount || 0);
        }, 0);
    }, [datas])

    //     let total = 0;
    // for (let num of numbers) {
    //     total = total + num;
    // }

    // Balance income 
    const totalBalance = totalIncome - totalExpense;
    // var TotalBalance = ({})
    // console.log(TotalBalance);

    // searchFunction
    const filteredcard = datas.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.date.toLowerCase().includes(search.toLowerCase())
    )

    const onEdit = (item) => {
        // setState(item) //item vech editing
        setState({
            income: item.income || '',
            amount: item.amount || '',
            title: item.title || '',
            category: item.category || 'Food'
        });
        setEdit(item.id) // id vech delete
    }

    const handleSubmit = () => {
        if (edit) {
            const updatedData = datas.map((item) =>
                item.id === edit ? { ...item, ...state } : item
            );
            setDatas(updatedData);  //Edit funtion
            setEdit(null);  //reset edit 
        } else {
            setDatas([...datas, { id: uniqid(), ...state }]); //Adding
        }
        setState({
            amount: '',
            title: "",
            date: "",
            category: "Food",
            income: ''
        });
        if (!edit) {
            setHidden(!hidden); // only when adding
        }

        // if (state.title === "") {
        //     setError('title nothing in')
        //     return;
        // }

    };

    // DeleteFunction
    const onDelete = (id) => {
        const UpdatedData = datas.filter(item => item.id !== id)
        setDatas(UpdatedData)
        console.log(id)
    }


    return (
        <div className='home-main-container'>
            <div className='first-container'>
                <Navbar search={setSearch} />
                <div>

                    <div className="amount-tracker">
                        <div className="income">
                            <p className="p2">Total income   <Landmark className="icon-landmark" /></p>
                            <span className="ti1"><IndianRupee className='indinRupee-icon' />{totalIncome}</span>
                        </div>
                        <div className="expense">
                            <p className="p2"> Total expense     <TrendingUp className='icon-TrendingUp' />  </p>
                            <span className="ti"><IndianRupee className='indinRupee-icon' />{totalExpense}</span>
                        </div>
                        <div className="balance">
                            <p className="p1">Total Balance     <TrendingDown className="icon-trendingDown" /></p>
                            <span className="ti"><IndianRupee className='indinRupee-icon' />{totalBalance}</span>
                        </div>

                    </div>
                </div>

                <div className='input-out-container'>

                    <div className='input-group'>
                        {/* //incomeInput */}
                        <label className='label'> Your Income</label>
                        <input
                            className='input-box'
                            type="number"
                            placeholder='INCOME'
                            value={state.income}
                            onChange={onIncome} />

                    </div>

                    <div className='input-group'>
                        {/* //titleInput */}
                        <label className='label'> Title</label>
                        <input
                            // className={`input-box ${!state.title && 'failed'}`}
                            className='input-box'
                            type="text"
                            // ref={inputRef} //Input render aayappol React automatically:
                            placeholder='TITLE'
                            value={state.title}
                            onChange={onTitle} />
                        {/* <div className='failed'>Error:{error}</div> */}
                    </div>

                    {state == state.amount} <div className='input-group'>
                        {/* //expenseInput */}
                        <label className='label'>Expense</label>
                        <input
                            className='input-box'
                            type="number"
                            placeholder='AMOUNT'
                            value={state.amount}
                            onChange={onAmount} />
                    </div>
                    <div className='input-group'>
                        {/* //category */}
                        <label className='label'>Category</label>
                        <select
                            className='input-box'
                            name="choose" value={state.category}
                            onChange={(e) => { setState({ ...state, category: e.target.value }) }}>
                            <option value='' >choose</option>
                            <option>Food</option>
                            <option >Travel</option>
                            <option >Dress</option>
                            <option >Shopping</option>
                            <option >Rent</option>
                            <option >EMI</option>
                            <option >Fuel</option>
                            <option >Entertainment</option>
                            <option >Income</option>
                            <option >Electric</option>
                            <option >Recharge</option>
                            <option >Family</option>
                            <option >Daily Spend</option>
                            <option>Groceries</option>
                            <option>Medical</option>
                            <option>Hospital</option>
                            <option>Insurance</option>
                            <option>Education</option>
                            <option>Books</option>
                            <option>Tuition</option>
                            <option>Internet</option>
                            <option>Mobile Bill</option>
                            <option>Water Bill</option>
                            <option>Gas Bill</option>
                            <option>Maintenance</option>
                            <option>Household</option>
                            <option>Furniture</option>
                            <option>Loan</option>
                            <option>Savings</option>
                            <option>Investment</option>
                            <option>Bank Charges</option>
                            <option>Tax</option>
                            <option>Gifts</option>
                            <option>Donation</option>
                            <option>Personal Care</option>
                            <option>Gym</option>
                            <option>Beauty</option>
                            <option>Pets</option>
                            <option>Child Care</option>
                            <option>Subscription</option>
                            <option>Streaming</option>
                            <option>Vacation</option>
                            <option>Vehicle Service</option>
                            <option>Parking</option>
                            <option>Office Expense</option>
                            <option>Business</option>
                            <option >Other</option>

                        </select>
                    </div>

                    <div className='input-group'>
                        <label className='label'> Date</label>
                        <input className='input-box'
                            type="date" value={state.date}
                            onChange={onDate} />
                    </div>

                    {/* //handleClick */}
                    <button className='sumibt-button' onClick={handleSubmit}>
                        {edit ? "Update" : "Add"}
                    </button>
                </div>


            </div>

            <div style={{ width: "100%", }}>



                <div className='list-container' >

                    <div className="table-box">
                        <div className="table-header">
                            <h2 className="table-title"> Expense Records</h2>
                        </div>
                        <table className='job-table'>
                            <thead>
                                <tr>
                                    <th>TITLE</th>
                                    <th>AMOUNT</th>
                                    <th>CATEGORY</th>
                                    <th>DATE</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredcard.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.title}</td>
                                        <td>{item.amount}</td>
                                        <td>{item.category}</td>
                                        <td>{item.date}</td>
                                        <td className="action-section">
                                            <button className='edit-button' onClick={() => onEdit(item)}>Edit <svg className='edit-icon ' viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M21 12a1 1 0 0 0-1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6a1 1 0 0 0 0-2H5a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-6a1 1 0 0 0-1-1m-15 .76V17a1 1 0 0 0 1 1h4.24a1 1 0 0 0 .71-.29l6.92-6.93L21.71 8a1 1 0 0 0 0-1.42l-4.24-4.29a1 1 0 0 0-1.42 0l-2.82 2.83-6.94 6.93a1 1 0 0 0-.29.71m10.76-8.35 2.83 2.83-1.42 1.42-2.83-2.83ZM8 13.17l5.93-5.93 2.83 2.83L10.83 16H8Z" /></svg></button>
                                            <button className='delete-button' onClick={() => { onDelete(item.id) }}>Delete <svg className='delete-icon' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2h4a1 1 0 1 1 0 2h-1.069l-.867 12.142A2 2 0 0 1 17.069 22H6.93a2 2 0 0 1-1.995-1.858L4.07 8H3a1 1 0 0 1 0-2h4zm2 2h6V4H9zM6.074 8l.857 12H17.07l.857-12zM10 10a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1m4 0a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1" fill="#0d0d0d" /></svg></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                    <div className='chart-container'>

                        <h3 style={{ fontFamily: "sans-serif", fontWeight: "700" }}>Expense Chart</h3>
                        <div className="out-container-pieChartcomponet">  <PieChartComponet /></div>

                        <h3 style={{ fontFamily: "sans-serif", fontWeight: "700" }}>MonthlyExpense Chart</h3>
                        <div className="out-container-barcharted"> <BarCharted /></div>
                    </div>

                </div>
            </div>
        </div>
    )
}
export default HomePage