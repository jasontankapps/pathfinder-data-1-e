import MD, {Options} from 'react-markdown';
import pfdComponents from './markdown/Components';
import rehypeRaw from 'rehype-raw';

const Markdown: React.FC<Options> = ({children, ...props}) => {
	const {components} = props;
	const output = {...props};
	if(components) {
		// incoming components overwrite the basic ones
		output.components = {...pfdComponents, ...components}
	} else {
		output.components = pfdComponents;
	}
	return <><MD rehypePlugins={[rehypeRaw]} {...output}>{children}</MD></>;
};

export default Markdown;
