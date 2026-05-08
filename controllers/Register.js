
const register = async(req,res)=>{
    console.log('resgister',req.body);
    res.send('register ',req.body);
}
export default register;