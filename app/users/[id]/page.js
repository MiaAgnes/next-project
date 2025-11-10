import Link from "next/link";
import styles from "./../page.module.css";

export default function Users() {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
        <h1>Posts</h1>
        <p>Here is a list of users</p>
        <ol>
          <li>
            <Link href="/users/1">User 1</Link>
          </li>
          <li>
            <Link href="/users/2">User 2</Link>
          </li>
          <li>
            <Link href="/users/3">User 3</Link>
          </li>
        </ol>
        </main>
      </div>
    );
  }