// import './Admin1.css';

function Account(){
    return(
        <>
        <main>
  <div className="content">
    <p>All orders</p>
    <br />
    <br />
    <table>
      <thead>
        <tr>
          <th scope="col" width="50px">
            ID
          </th>
          <th scope="col" width="100px">
            Name
          </th>
          <th scope="col" width="290px">
            Email
          </th>
          <th scope="col" width="120px">
            Phone
          </th>
          <th scope="col" width="120px">
            DOB
          </th>
          <th scope="col" width="100px">
            Passward
          </th>
          <th scope="col" width="100px">
            Gender
          </th>
          <th scope="col" width="90px">
            Country
          </th>
        </tr>
      </thead>
     
      <tbody id="users"></tbody>
    </table>
  </div>
</main>

        </>
    )
}
export default Account;