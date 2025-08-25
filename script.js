function displayNumber(num)
{
    console.log(num);
    result.value+=num
    
}
function clearText()
{
    result.value=""
}
function lastDigit()
{
   result.value = result.value.slice(0,-1) 
}
function calculate()
{
    result.value=eval(result.value)
}