import React, { useMemo, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus } from 'lucide-react';

export default function BudgetPlanner(){
 const [months,setMonths]=useState(['Март','Апрель','Май']);
 const [income,setIncome]=useState([{name:'Доход мужа',vals:[10000,10000,10000]},{name:'Доход жены',vals:[7500,7500,7500]}]);
 const [expenses,setExpenses]=useState([{name:'Аренда/ипотека',vals:[4000,4000,4000]},{name:'Коммунальные',vals:[600,600,600]},{name:'Питание',vals:[2000,2000,2000]}]);
 const update=(rows,setter,i,m,v)=>setter(rows.map((r,ri)=>ri===i?{...r,vals:r.vals.map((x,mi)=>mi===m?Number(v)||0:x)}:r));
 const rename=(rows,setter,i,v)=>setter(rows.map((r,ri)=>ri===i?{...r,name:v}:r));
 const addRow=(rows,setter,title)=>setter([...rows,{name:title,vals:months.map(()=>0)}]);
 const delRow=(rows,setter,i)=>setter(rows.filter((_,ri)=>ri!==i));
 const addMonth=()=>{const name='Месяц '+(months.length+1);setMonths([...months,name]);setIncome(income.map(r=>({...r,vals:[...r.vals,0]})));setExpenses(expenses.map(r=>({...r,vals:[...r.vals,0]})));};
 const totals=(rows,m)=>rows.reduce((a,r)=>a+(+r.vals[m]||0),0);
 return <div className='p-6 grid gap-6'>
 <h1 className='text-2xl font-bold'>Интерактивный семейный бюджет</h1>
 <div><Button onClick={addMonth}>Добавить месяц</Button></div>
 <Card><CardContent className='p-4'>
 <div className='flex justify-between mb-3'><h2 className='font-semibold'>Доходы</h2><Button onClick={()=>addRow(income,setIncome,'Новый доход')}><Plus className='w-4 h-4 mr-1'/>Добавить</Button></div>
 <table className='w-full text-sm'><thead><tr><th>Статья</th>{months.map((m,i)=><th key={i}>{m}</th>)}<th></th></tr></thead><tbody>
 {income.map((r,i)=><tr key={i}><td><Input value={r.name} onChange={e=>rename(income,setIncome,i,e.target.value)}/></td>{months.map((m,mi)=><td key={mi}><Input type='number' value={r.vals[mi]} onChange={e=>update(income,setIncome,i,mi,e.target.value)}/></td>)}<td><Button variant='ghost' onClick={()=>delRow(income,setIncome,i)}><Trash2 className='w-4 h-4'/></Button></td></tr>)}
 <tr className='font-semibold'><td>Итого</td>{months.map((m,mi)=><td key={mi}>{totals(income,mi)}</td>)}<td></td></tr>
 </tbody></table></CardContent></Card>
 <Card><CardContent className='p-4'>
 <div className='flex justify-between mb-3'><h2 className='font-semibold'>Расходы</h2><Button onClick={()=>addRow(expenses,setExpenses,'Новый расход')}><Plus className='w-4 h-4 mr-1'/>Добавить</Button></div>
 <table className='w-full text-sm'><thead><tr><th>Статья</th>{months.map((m,i)=><th key={i}>{m}</th>)}<th></th></tr></thead><tbody>
 {expenses.map((r,i)=><tr key={i}><td><Input value={r.name} onChange={e=>rename(expenses,setExpenses,i,e.target.value)}/></td>{months.map((m,mi)=><td key={mi}><Input type='number' value={r.vals[mi]} onChange={e=>update(expenses,setExpenses,i,mi,e.target.value)}/></td>)}<td><Button variant='ghost' onClick={()=>delRow(expenses,setExpenses,i)}><Trash2 className='w-4 h-4'/></Button></td></tr>)}
 <tr className='font-semibold'><td>Итого</td>{months.map((m,mi)=><td key={mi}>{totals(expenses,mi)}</td>)}<td></td></tr>
 </tbody></table></CardContent></Card>
 <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><Card className='rounded-2xl shadow'><CardContent className='p-4'><h2 className='font-semibold mb-3'>Баланс по месяцам</h2><div className='grid md:grid-cols-3 gap-3'>{months.map((m,mi)=><div key={mi} className='rounded-2xl border bg-white p-4'><div>{m}</div><div className='text-2xl font-bold'>{currency(totals(income,mi)-totals(expenses,mi))}</div><div className='text-sm mt-1'>Норма сбережений: {savingsRate(mi)}%</div></div>)}</div></CardContent></Card></motion.div>
 </div>
}
