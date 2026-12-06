export default function Conditions(props){

               const role = props.role;

               if (role === 'admin') {
                    return <h2>Welcome, Admin!</h2>
               }
               else if (role === 'editor') {
                    return <h2>Welcome, Editor!</h2>
               }
               else {
                    return <h2>Welcome, Guest!</h2>
               }
               


}