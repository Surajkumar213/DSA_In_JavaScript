function largeData(arr){
  let large = arr[0];
  for(let i = 1; i<= arr.length -1 ; i++){
    if(large < arr[i]) 
      large = arr[i];
  }
  console.log(large);
}

arr = [10,2,40,20,4,70];
largeData(arr);