import { FC, ReactNode, useContext } from 'react';
import { useLocation } from 'wouter';
import { useAppDispatch } from '../store/hooks';
import { goTo } from '../store/historySlice';
import ScrollContainer from './ScrollContainer';
import Link from './Link';
import { convertTextToLink } from "./convertLinks";
import { IdContext } from './contexts';
import getLink from './getLink';

interface BaseProps {
	id?: string
	a?: ReactNode
	b?: ReactNode
	c?: ReactNode
	d?: ReactNode
	e?: ReactNode
	f?: ReactNode
	g?: ReactNode
	h?: ReactNode
	i?: ReactNode
	j?: ReactNode
	k?: ReactNode
	l?: ReactNode
	m?: ReactNode
	n?: ReactNode
	o?: ReactNode
	p?: ReactNode
	q?: ReactNode
	r?: ReactNode
	s?: ReactNode
	t?: ReactNode
	u?: ReactNode
	v?: ReactNode
	w?: ReactNode
	x?: ReactNode
	y?: ReactNode
	z?: ReactNode
}
type InfoProps = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z";

type Nav = (x: string) => void

interface FormatterProps extends BaseProps {
	id: string
	navigator: Nav
}

interface FormatProps {
	required: InfoProps[]
	possiblyRequired?: InfoProps[][]
	formatter: (x: FormatterProps) => ReactNode
	postFormatter?: (x: FormatterProps) => ReactNode
	className?: string
}

const FormatObject: { [x: string]: FormatProps } = {
	faithhead: {
		required: ["w"],
		className: "lessRound backOnly",
		formatter: (props) => {
			const {w, m} = props;
			const [deity, link] = String(w).split("~");
			const [monster, mLink] = (m ? String(m) : "").split("~");
			return (
				<table className="hl"><tbody>
					<tr>
						<th scope="row">Pathfinder Wiki</th>
						<td><a href={
							"https://www.pathfinderwiki.com/wiki/" + (link || deity)
						} data-outgoing>{deity}</a></td>
					</tr>
					{m ? <tr>
						<th scope="row">Monster Link</th>
						<td><Link to={"/monster/" + convertTextToLink(mLink || monster)}>{monster}</Link></td>
					</tr> : <></>}
				</tbody></table>
			);
		}
	}
};

type Format = keyof typeof FormatObject

interface FloaterProps extends BaseProps {
	format: Format
}

const Floater: FC<FloaterProps> = (props) => {
	const {format, id, ...others} = props;
	const dispatch = useAppDispatch();
	const [, navigate] = useLocation();
	const cId = useContext(IdContext) + "-Floater-" + format + (id ? "-" + id : "");
	const navigator = (to: string) => {
		const link = "/" + getLink(to);
		dispatch(goTo(link));
		navigate(link);
	};
	const object = FormatObject[format];
	if(!object) {
		return <p><strong>ERROR unknown &lt;Floater&gt; format.</strong></p>;
	}
	const {required, possiblyRequired, formatter, className, postFormatter} = FormatObject[format];
	if(
		!required.every(x => others[x] !== undefined)
		|| (
			possiblyRequired && possiblyRequired.every(
				pr => !(
					pr.every(x => others[x] !== undefined)
					|| pr.every(x => others[x] === undefined)
				)
			)
		)
	) {
		return <p><strong>ERROR &lt;Floater&gt; element missing required prop(s).</strong></p>;
	}
	return (
		<div className={"roundish floater constrained" + (className ? " " + className : "")}>
			<ScrollContainer id={cId + "-scrollcontainer"}>
				{formatter({...others, id: cId, navigator})}
			</ScrollContainer>
			{postFormatter ? postFormatter({...others, id: cId, navigator}) : <></>}
		</div>
	);
};

export default Floater
