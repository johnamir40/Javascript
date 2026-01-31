function mirass() {
  let miras = Number(prompt("ما هي قيمة الميراث؟"));
  let alive = confirm("هل الزوجة حية ؟");

  if (alive == true) {
    let miraswife = miras / 8;
    miras = miras - miraswife;
    console.log(
      "ميراث الزوجة هو  " + miraswife + " الميراث المتبقي  : " + miras,
    );
  }

  let boy = Number(prompt("عدد الأولاد؟"));
  let girl = Number(prompt("عدد البنات"));

  let totalshare = boy * 2 + girl;
  let share = miras / totalshare;

  console.log("ميرات الاولاد " + boy + " : " + share * 2);

  console.log("ميرات البنات  عددهم " + girl + " : " + share);
}

function gymCalc() {
  let month = +prompt("Enter number of month ?");
  let sub = month * 350;
  let discount = 0;

  if (month >= 6) {
    discount = sub * 0.1;
    sub = sub - discount;
  } else if (month >= 12) {
    discount = sub * 0.15;
    sub = sub - discount;
  }

  console.log(" Membership sub : " + sub + "  discount :" + discount);

  let pt = confirm("do you want Personal training (200)?");

  if (pt == true) {
    sub += 200;
    console.log(" after your personal trianer fee : " + sub);
  } else {
    sub;
  }

  let vat = sub * 0.14;
  sub = sub * 1.14;
  console.log("Your VAT : " + vat + " Total Membership : " + sub);
}

function simplecheckout() {
  let itemprice = +prompt("Enter the price of the item ? ");
  let quantity = +prompt("Enter Quantity ");

  let price = itemprice * quantity;

  if (price < 1000) {
    price += 60;
    console.log("your shipping : " + price);
  }

  let discount = confirm("do you have a coupoun discount");
  if (discount == true) {
    price = price * 0.9;
    console.log("your discount is 10%  and the price is " + price);
  }

  let vat = price * 0.14;
  price = price * 1.14;
  console.log("Your VAT : " + vat + " Total price : " + price);
}
