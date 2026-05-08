
const login = async(req,res)=>{
    console.log('login',req.body);
    res.send('login ',req.body);
}
export default login;