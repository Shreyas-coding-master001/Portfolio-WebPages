export default async function Page({params}) {
    const paramsPage = await params;

    const slug = paramsPage.slug;

    return (
        <div>Project no: {slug}</div>
    );
}