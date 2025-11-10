import styles from "./../page.module.css";

export default function Users() {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
        <h1>Users</h1>
        <h2>Here is a list of users</h2>
        <ol className={styles.list}>
          <li>Alice</li>
          <li>Bob</li>
          <li>Charlie</li>
          <li>Diana</li>
          <li>David</li>
        </ol>
        </main>
      </div>
    );
  }