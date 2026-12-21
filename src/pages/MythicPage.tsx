import { useParams } from 'wouter';
import getItem from '../components/getItem';
import mythic from './subpages/_GEN_mythic';
import BasicTalentPage from './BasicTalentPage';

type Data = typeof mythic;

type Params = { id?: keyof Data };

const MythicPage: React.FC = () => {

	const { id } = useParams<Params>();

	const { hasJL, title, jsx, topLink, notBookmarkable, tree } = getItem<Data>(id, mythic);

	return <BasicTalentPage
		id={id || "not_found"}
		hasJL={hasJL}
		title={title}
		prefix="mythic"
		topLink={topLink}
		topLinkInfo={{mythic: ["Mythic Paths", "rule/mythic_paths"]}}
		tree={tree}
		things={{"mythic": "mythic path ability"}}
		notBookmarkable={notBookmarkable}
	>{jsx}</BasicTalentPage>;
};

export default MythicPage;
