import type { INodeProperties } from 'n8n-workflow';

/**
 * Platform operations that map 1:1 onto one Groundsocial endpoint. Each one is described once here,
 * and both the node's properties and its execute() routing are generated from this table.
 */

interface FieldSpec {
	/** n8n parameter name */
	name: string;
	/** API parameter the value is sent as */
	param: string;
	displayName: string;
	description?: string;
	placeholder?: string;
	/** options fields: [display name, value] */
	options?: Array<[string, string]>;
	default?: string;
}

export interface OperationSpec {
	value: string;
	name: string;
	action: string;
	description: string;
	endpoint: string;
	/** The endpoint returns a page of results: Simplify splits it into one item per result */
	list?: boolean;
	required: FieldSpec[];
	optional?: FieldSpec[];
}

interface ResourceSpec {
	value: string;
	name: string;
	operations: OperationSpec[];
}

const tiktokHandle: FieldSpec = {
	name: 'handle',
	param: 'handle',
	displayName: 'Username',
	placeholder: 'e.g. khaby.lame',
	description: 'Handle with or without the @, or a profile URL',
};
const tiktokVideo: FieldSpec = {
	name: 'videoId',
	param: 'id',
	displayName: 'Video ID or URL',
	placeholder: 'e.g. https://www.tiktok.com/@user/video/7300000000000000000',
};
const instagramUser: FieldSpec = {
	name: 'username',
	param: 'username',
	displayName: 'Username',
	placeholder: 'e.g. natgeo',
	description: 'Username with or without the @, or a profile URL',
};
const instagramPost: FieldSpec = {
	name: 'shortcode',
	param: 'shortcode',
	displayName: 'Post Shortcode or URL',
	placeholder: 'e.g. https://www.instagram.com/p/C0000000000/',
};
const youtubeVideo: FieldSpec = {
	name: 'videoId',
	param: 'id',
	displayName: 'Video ID or URL',
	placeholder: 'e.g. dQw4w9WgXcQ',
};
const youtubeChannel: FieldSpec = {
	name: 'channel',
	param: 'channel',
	displayName: 'Channel',
	placeholder: 'e.g. @mkbhd',
	description: 'Channel ID (UC…), handle or channel URL',
};
const language: FieldSpec = {
	name: 'language',
	param: 'language',
	displayName: 'Language',
	placeholder: 'e.g. en',
	description: 'ISO 639-1 language code. Leave empty for the original language.',
};
const xUser: FieldSpec = {
	name: 'username',
	param: 'username',
	displayName: 'Username',
	placeholder: 'e.g. n8n_io',
	description: 'Handle with or without the @, or a profile URL',
};
const linkedinCompany: FieldSpec = {
	name: 'company',
	param: 'company',
	displayName: 'Company',
	placeholder: 'e.g. n8n',
	description: 'The part after /company/ in the page URL, or the full URL',
};
const country: FieldSpec = {
	name: 'country',
	param: 'country',
	displayName: 'Country',
	placeholder: 'e.g. US',
	description: 'Two-letter country the ads reached, or ALL',
};
const adStatus: FieldSpec = {
	name: 'status',
	param: 'status',
	displayName: 'Status',
	options: [
		['Active', 'active'],
		['All', 'all'],
		['Inactive', 'inactive'],
	],
	default: 'active',
};
const adMedia: FieldSpec = {
	name: 'mediaType',
	param: 'media_type',
	displayName: 'Media Type',
	options: [
		['All', 'all'],
		['Image', 'image'],
		['Meme', 'meme'],
		['None', 'none'],
		['Video', 'video'],
	],
	default: 'all',
};
const cursor = (param: string): FieldSpec => ({
	name: 'cursor',
	param,
	displayName: 'Cursor',
	description:
		'Cursor from the previous page (turn off Simplify to see it). Leave empty for the first page.',
});
const videoSort: FieldSpec = {
	name: 'sort',
	param: 'sort',
	displayName: 'Sort',
	options: [
		['Latest', 'latest'],
		['Oldest', 'oldest'],
		['Popular', 'popular'],
	],
	default: 'latest',
};

export const platformResources: ResourceSpec[] = [
	{
		value: 'instagram',
		name: 'Instagram',
		operations: [
			{
				value: 'getProfile',
				name: 'Get Profile',
				action: 'Get an Instagram profile',
				description: 'Get a profile with follower counts and bio',
				endpoint: 'instagram.user.get',
				required: [instagramUser],
			},
			{
				value: 'getUserPosts',
				name: 'Get User Posts',
				action: 'Get posts of an Instagram account',
				description: 'Get the latest posts of an account',
				endpoint: 'instagram.user.posts',
				list: true,
				required: [instagramUser],
				optional: [cursor('cursor')],
			},
			{
				value: 'getUserReels',
				name: 'Get User Reels',
				action: 'Get reels of an Instagram account',
				description: 'Get the latest reels of an account',
				endpoint: 'instagram.user.reels',
				list: true,
				required: [instagramUser],
				optional: [cursor('cursor')],
			},
			{
				value: 'getPost',
				name: 'Get Post',
				action: 'Get an Instagram post',
				description: 'Get a post or reel with its caption and counts',
				endpoint: 'instagram.post.get',
				required: [instagramPost],
			},
			{
				value: 'getPostComments',
				name: 'Get Post Comments',
				action: 'Get comments on an Instagram post',
				description: 'Get comments on a post or reel',
				endpoint: 'instagram.post.comments',
				list: true,
				required: [instagramPost],
				optional: [cursor('cursor')],
			},
		],
	},
	{
		value: 'linkedin',
		name: 'LinkedIn',
		operations: [
			{
				value: 'getProfile',
				name: 'Get Profile',
				action: 'Get a LinkedIn profile',
				description: 'Get a public member profile',
				endpoint: 'linkedin.profile.get',
				required: [
					{
						name: 'profile',
						param: 'profile',
						displayName: 'Profile',
						placeholder: 'e.g. https://www.linkedin.com/in/williamhgates',
						description: 'The part after /in/ in the profile URL, or the full URL',
					},
				],
			},
			{
				value: 'getCompany',
				name: 'Get Company',
				action: 'Get a LinkedIn company',
				description: 'Get a company page with size, industry and description',
				endpoint: 'linkedin.company.get',
				required: [linkedinCompany],
			},
			{
				value: 'getCompanyPosts',
				name: 'Get Company Posts',
				action: 'Get posts of a LinkedIn company',
				description: 'Get the latest posts of a company page',
				endpoint: 'linkedin.company.posts',
				list: true,
				required: [linkedinCompany],
				optional: [cursor('after')],
			},
		],
	},
	{
		value: 'metaAdLibrary',
		name: 'Meta Ad Library',
		operations: [
			{
				value: 'searchAds',
				name: 'Search Ads',
				action: 'Search the Meta Ad Library',
				description: 'Search Facebook and Instagram ads by keyword',
				endpoint: 'facebook.ads.search',
				list: true,
				required: [
					{ name: 'query', param: 'q', displayName: 'Query', description: 'Search words' },
				],
				optional: [country, adStatus, adMedia, cursor('after')],
			},
			{
				value: 'getAdvertiserAds',
				name: 'Get Advertiser Ads',
				action: 'Get ads of an advertiser',
				description: 'Get the ads one Facebook Page is running',
				endpoint: 'facebook.ads.company',
				list: true,
				required: [
					{
						name: 'page',
						param: 'page',
						displayName: 'Page',
						placeholder: 'e.g. https://www.facebook.com/notionhq',
						description: 'Facebook Page ID, URL or vanity name',
					},
				],
				optional: [country, adStatus, adMedia, cursor('after')],
			},
		],
	},
	{
		value: 'threads',
		name: 'Threads',
		operations: [
			{
				value: 'getUserPosts',
				name: 'Get User Posts',
				action: 'Get posts of a Threads account',
				description: 'Get the latest posts of an account',
				endpoint: 'threads.user.posts',
				list: true,
				required: [{ ...instagramUser, placeholder: 'e.g. zuck' }],
				optional: [cursor('cursor')],
			},
			{
				value: 'searchPosts',
				name: 'Search Posts',
				action: 'Search Threads posts',
				description: 'Search posts by keyword',
				endpoint: 'threads.search.posts',
				list: true,
				required: [
					{ name: 'query', param: 'q', displayName: 'Query', description: 'Search words' },
				],
				optional: [
					{
						name: 'sort',
						param: 'sort',
						displayName: 'Sort',
						options: [
							['Recent', 'recent'],
							['Top', 'top'],
						],
						default: 'top',
					},
				],
			},
		],
	},
	{
		value: 'tiktok',
		name: 'TikTok',
		operations: [
			{
				value: 'getProfile',
				name: 'Get Profile',
				action: 'Get a TikTok profile',
				description: 'Get a profile with follower, like and video counts',
				endpoint: 'tiktok.user.get',
				required: [tiktokHandle],
			},
			{
				value: 'getUserVideos',
				name: 'Get User Videos',
				action: 'Get videos of a TikTok account',
				description: 'Get the videos of an account, latest or most popular first',
				endpoint: 'tiktok.user.videos',
				list: true,
				required: [tiktokHandle],
				optional: [videoSort, cursor('cursor')],
			},
			{
				value: 'searchVideos',
				name: 'Search Videos',
				action: 'Search TikTok videos',
				description: 'Search videos by keyword',
				endpoint: 'tiktok.search.videos',
				list: true,
				required: [
					{ name: 'query', param: 'q', displayName: 'Query', description: 'Search words' },
				],
				optional: [cursor('cursor')],
			},
			{
				value: 'getVideoComments',
				name: 'Get Video Comments',
				action: 'Get comments on a TikTok video',
				description: 'Get comments on a video',
				endpoint: 'tiktok.video.comments',
				list: true,
				required: [tiktokVideo],
				optional: [cursor('cursor')],
			},
			{
				value: 'getTranscript',
				name: 'Get Transcript',
				action: 'Get a TikTok video transcript',
				description: 'Get the spoken words of a video as text',
				endpoint: 'tiktok.video.transcript',
				required: [tiktokVideo],
				optional: [language],
			},
		],
	},
	{
		value: 'x',
		name: 'X',
		operations: [
			{
				value: 'getUser',
				name: 'Get User',
				action: 'Get an X profile',
				description: 'Get a profile with follower counts and bio',
				endpoint: 'x.user.get',
				required: [xUser],
			},
			{
				value: 'getUserPosts',
				name: 'Get User Posts',
				action: 'Get posts of an X account',
				description: 'Get the latest posts of an account',
				endpoint: 'x.user.tweets',
				list: true,
				required: [xUser],
			},
			{
				value: 'getPost',
				name: 'Get Post',
				action: 'Get an X post',
				description: 'Get one post with its counts',
				endpoint: 'x.tweet.get',
				required: [
					{
						name: 'postId',
						param: 'id',
						displayName: 'Post ID or URL',
						placeholder: 'e.g. https://x.com/n8n_io/status/1800000000000000000',
					},
				],
			},
		],
	},
	{
		value: 'youtube',
		name: 'YouTube',
		operations: [
			{
				value: 'getTranscript',
				name: 'Get Transcript',
				action: 'Get a video transcript',
				description: 'Get the transcript of a video',
				endpoint: 'youtube.video.transcript',
				required: [youtubeVideo],
				optional: [language],
			},
			{
				value: 'getVideo',
				name: 'Get Video',
				action: 'Get a YouTube video',
				description: 'Get a video with its title, description and counts',
				endpoint: 'youtube.video.get',
				required: [youtubeVideo],
			},
			{
				value: 'getVideoComments',
				name: 'Get Video Comments',
				action: 'Get comments on a YouTube video',
				description: 'Get top or newest comments on a video',
				endpoint: 'youtube.video.comments',
				list: true,
				required: [youtubeVideo],
				optional: [
					{
						name: 'order',
						param: 'order',
						displayName: 'Order',
						options: [
							['Newest', 'newest'],
							['Top', 'top'],
						],
						default: 'top',
					},
					cursor('after'),
				],
			},
			{
				value: 'getChannel',
				name: 'Get Channel',
				action: 'Get a YouTube channel',
				description: 'Get a channel with subscriber and video counts',
				endpoint: 'youtube.channel.get',
				required: [youtubeChannel],
			},
			{
				value: 'getChannelVideos',
				name: 'Get Channel Videos',
				action: 'Get videos of a YouTube channel',
				description: 'Get the videos of a channel, latest or most popular first',
				endpoint: 'youtube.channel.videos',
				list: true,
				required: [youtubeChannel],
				optional: [videoSort, cursor('after')],
			},
			{
				value: 'search',
				name: 'Search',
				action: 'Search YouTube',
				description: 'Search videos, Shorts, channels or playlists',
				endpoint: 'youtube.search.videos',
				list: true,
				required: [
					{ name: 'query', param: 'q', displayName: 'Query', description: 'Search words' },
				],
				optional: [
					{
						name: 'type',
						param: 'type',
						displayName: 'Type',
						options: [
							['All', 'all'],
							['Channel', 'channel'],
							['Playlist', 'playlist'],
							['Short', 'short'],
							['Video', 'video'],
						],
						default: 'all',
					},
					{
						name: 'sort',
						param: 'sort',
						displayName: 'Sort',
						options: [
							['Date', 'date'],
							['Popular', 'popular'],
							['Rating', 'rating'],
							['Relevance', 'relevance'],
						],
						default: 'relevance',
					},
					{
						name: 'uploadDate',
						param: 'upload_date',
						displayName: 'Upload Date',
						options: [
							['Last Hour', 'hour'],
							['This Month', 'month'],
							['This Week', 'week'],
							['This Year', 'year'],
							['Today', 'today'],
						],
						default: 'week',
					},
					cursor('after'),
				],
			},
		],
	},
];

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);

function toProperty(field: FieldSpec): INodeProperties {
	const base = {
		displayName: field.displayName,
		name: field.name,
		...(field.description ? { description: field.description } : {}),
		...(field.placeholder ? { placeholder: field.placeholder } : {}),
	};
	if (field.options) {
		return {
			...base,
			type: 'options',
			options: field.options.map(([name, value]) => ({ name, value })),
			default: field.default ?? field.options[0][1],
		};
	}
	return { ...base, type: 'string', default: field.default ?? '' };
}

export function platformProperties(): INodeProperties[] {
	const properties: INodeProperties[] = [];
	for (const resource of platformResources) {
		const operations = [...resource.operations].sort(byName);
		const firstOperation = resource.operations[0].value;
		properties.push({
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show: { resource: [resource.value] } },
			options: operations.map((op) => ({
				name: op.name,
				value: op.value,
				description: op.description,
				action: op.action,
			})),
			default: firstOperation,
		});
		for (const op of resource.operations) {
			const show = { resource: [resource.value], operation: [op.value] };
			for (const field of op.required) {
				properties.push({ ...toProperty(field), required: true, displayOptions: { show } });
			}
			if (op.list) {
				properties.push({
					displayName: 'Simplify',
					name: 'simplify',
					type: 'boolean',
					default: true,
					displayOptions: { show },
					description:
						'Whether to return one item per result instead of the raw page with its cursor',
				});
			}
			if (op.optional?.length) {
				properties.push({
					displayName: 'Options',
					name: 'options',
					type: 'collection',
					placeholder: 'Add option',
					default: {},
					displayOptions: { show },
					options: op.optional.map(toProperty).sort(byName),
				});
			}
		}
	}
	return properties;
}

export function findPlatformOperation(
	resource: string,
	operation: string,
): OperationSpec | undefined {
	return platformResources
		.find((r) => r.value === resource)
		?.operations.find((op) => op.value === operation);
}

/** The page's array of results: the largest top-level array of objects in the response. */
export function resultsOf(response: unknown): unknown[] | undefined {
	if (Array.isArray(response)) return response;
	if (typeof response !== 'object' || response === null) return undefined;
	let best: unknown[] | undefined;
	for (const value of Object.values(response)) {
		if (
			Array.isArray(value) &&
			value.every((v) => typeof v === 'object' && v !== null) &&
			(!best || value.length > best.length)
		) {
			best = value;
		}
	}
	return best;
}
