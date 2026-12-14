import { FC, ReactNode, useContext } from 'react';
import { IdContext, TitleContext } from './contexts';
import { convertTextToLink } from './convertLinks';
import Link from './Link';

type Columns = "W" | "C" | "A" | "R" | "T" | "I" | "B" | "D" | "P" | "O" | "G" | "Z" | "S" | "E";

interface GridProps {
	cols: Columns[]
	rows: [string, ...ReactNode[]][]
	notes?: ReactNode[]
}

const $classes: {[key in Columns]: string} = {
	E: "Adept",
	A: "Antipaladin",
	B: "Bard",
	G: "Bloodrager",
	C: "Cleric",
	D: "Druid",
	I: "Inquisitor",
	O: "Oracle",
	P: "Paladin",
	R: "Ranger",
	S: "Sorcerer",
	W: "Warpriest",
	T: "Witch",
	Z: "Wizard"
};
const $order: Columns[] = ["E","A","B","G","C","D","I","O","P","R","S","W","T","Z"];

const Grid: FC<GridProps> = (props) => {
	const {cols, rows, notes} = props;
	const id = useContext(IdContext) + "-grid";
	const deity = useContext(TitleContext);
	const order = $order.filter(o => cols.includes(o));
	return (<>
		<p>{deity} grants the ability to learn, prepare and cast additional spells to the following classes at the listed levels.</p>
		<div className="tableWrap"><table className="openGrid">
			<thead>
				<tr>
					<th>Spell</th>
					{order.map(c => <th key={`${id}-${c}`}>{$classes[c]}</th>)}
				</tr>
			</thead>
			<tbody>
				{rows.map(row => {
					const rId = id + "-" + row[0] + "-row";
					const spell = row[0];
					const link = convertTextToLink(spell);
					return <tr key={rId}>{row.map((cell, i) => {
						const key = `${rId}-${i}`;
						if(i === 0) {
							return <td key={key}><Link to={"/spell/"+link}>{spell}</Link></td>;
						}
						return <td key={key}>{cell}</td>;
					})}</tr>;
				})}
			</tbody>
		</table></div>
		{notes ? <div className="compressed shrunken ion-margin-bottom"><blockquote>{
			notes.map((n,i) => {
				return <p key={`${id}-note-${i}`}>{n}</p>;
			})
		}</blockquote></div> : ""}
	</>);
};

export default Grid;
