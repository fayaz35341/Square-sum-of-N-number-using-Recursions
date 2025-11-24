class Sol{
    fac(n){
        if (n<=1){
            return n
        }
        return n*n+this.fac(n-1)
    }
}
const n=parseInt(prompt('enter a Number'))
console.log(new Sol().fac(n))
