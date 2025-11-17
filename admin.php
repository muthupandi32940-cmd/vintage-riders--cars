<?php
include 'db_connect.php';
$result = mysqli_query($db, "SELECT * FROM user");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Admin Panel - Vintage Riders</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f7f7f9; }
    h2 { color: #1976d2; }
    table { border-collapse: collapse; width: 80%; margin: 30px auto; background: #fff; }
    th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
    th { background: #1976d2; color: #fff; }
    tr:nth-child(even) { background: #f2f2f2; }
  </style>
</head>
<body>
  <h2>Admin Panel :- </h2><br>
  <h2>User List</h2>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Phone</th>
        <th>Address</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
        <?php 
        if ($result && mysqli_num_rows($result) > 0) { 
          $i=1; 
          while($row = mysqli_fetch_assoc($result)) { 
        ?>
        <tr>
          <td><?php echo $i++; ?></td>
            <td><?php echo htmlspecialchars($row['name']); ?></td>
            <td><?php echo htmlspecialchars($row['phone number']); ?></td>
            <td><?php echo htmlspecialchars($row['address']); ?></td>
            <td><?php echo htmlspecialchars($row['email']); ?></td>
        </tr>
        <?php 
          } 
        } else { ?>
        <tr><td colspan="5">No users found.</td></tr>
        <?php } ?>
    </tbody>
  </table>

  <h2>Contact Messages</h2>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Message</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      <?php
      $msg_result = mysqli_query($db, "SELECT * FROM contactmessage ORDER BY created_at DESC");
      if ($msg_result && mysqli_num_rows($msg_result) > 0) {
        while($msg = mysqli_fetch_assoc($msg_result)) {
      ?>
      <tr>
        <td><?php echo $msg['id']; ?></td>
        <td><?php echo htmlspecialchars($msg['name']); ?></td>
        <td><?php echo htmlspecialchars($msg['email']); ?></td>
        <td><?php echo htmlspecialchars($msg['message']); ?></td>
        <td><?php echo htmlspecialchars($msg['created_at']); ?></td>
      </tr>
      <?php
        }
      } else {
      ?>
      <tr><td colspan="5">No messages found.</td></tr>
      <?php } ?>
    </tbody>
  </table>

  <h2>Registered Users</h2>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Alt Phone</th>
        <th>Address</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      <?php
      $reg_result = mysqli_query($db, "SELECT * FROM `registered form` ORDER BY created_at DESC");
      if ($reg_result && mysqli_num_rows($reg_result) > 0) {
        while($reg = mysqli_fetch_assoc($reg_result)) {
      ?>
      <tr>
        <td><?php echo $reg['id']; ?></td>
        <td><?php echo htmlspecialchars($reg['name']); ?></td>
        <td><?php echo htmlspecialchars($reg['email']); ?></td>
        <td><?php echo htmlspecialchars($reg['phone']); ?></td>
        <td><?php echo htmlspecialchars($reg['altphone']); ?></td>
        <td><?php echo htmlspecialchars($reg['address']); ?></td>
        <td><?php echo htmlspecialchars($reg['created_at']); ?></td>
      </tr>
      <?php
        }
      } else {
      ?>
      <tr><td colspan="7">No registered users found.</td></tr>
      <?php } ?>
    </tbody>
  </table>
</body>
</html>


