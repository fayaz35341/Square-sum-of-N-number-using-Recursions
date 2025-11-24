class Sol():
    def fac(self,n):
        if n<=1:
            return n
        return  n*n+self.fac(n-1)
n=int(input())
print(Sol().fac(n))
