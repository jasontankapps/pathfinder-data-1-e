import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={129} basicObedience={"Destroy something someone else created, working the whole hour to wreck the object as much as possible."} basicBenefit={"Gain a +4 profane bonus on saving throws against area effects that deal hit point damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/shatter› 2/day",icons1:["magic"],boon2:"‹spell/hunger for flesh› 2/day",icons2:["magic"],boon3:"‹spell/legend lore› 2/day",icons3:["magic"]}}} type="qlippoth_lord" />;
};

export default Info;
