import { supabase } from '../services/supabase';

// 多様なブログテンプレート
const blogTemplates = [
    {
        titleTemplates: [
            '新春特別企画！限定メニューのご案内',
            '週末限定イベント開催のお知らせ',
            'スタッフ紹介 〜今月の注目の一人〜',
            '季節の味わい、新メニュー登場！',
            'お客様の声をご紹介します',
            '店内リニューアルが完了しました',
            'anniversary記念キャンペーン',
            '深夜営業開始のお知らせ',
            '特別ゲストをお迎えしてのイベント',
            'プレミアム会員様限定サービス'
        ],
        summaryTemplates: [
            '皆様に感謝の気持ちを込めて、特別なサービスをご用意いたしました。この機会をお見逃しなく！',
            '当店自慢の新メニューが登場。こだわりの食材と熟練の技で、最高の一品をご提供します。',
            'いつもご愛顧いただいているお客様へ、スタッフ一同心を込めてサービスさせていただきます。',
            '季節の移ろいとともに、新しい魅力をお届けします。ぜひこの機会にお越しください。',
            'お客様からいただいた貴重なご意見を参考に、さらなるサービス向上に努めてまいります。'
        ],
        contentTemplate: `
皆様、いつも当店をご利用いただき誠にありがとうございます。

今回は特別なお知らせがございます。お客様にさらにご満足いただけるよう、新しい試みをスタートいたします。

■ 新サービスのご紹介

長年お客様からご要望をいただいておりましたサービスを、ついに開始することができました。これまで以上に快適にお過ごしいただけるよう、細部にまでこだわりました。

スタッフ一同、お客様のご来店を心よりお待ちしております。ぜひこの機会に新しいサービスをご体験ください。

■ こだわりのポイント

当店が最も大切にしているのは、お客様お一人おひとりとのコミュニケーションです。お客様のご要望に真摯に耳を傾け、最適なサービスをご提供できるよう努めています。

また、清潔で居心地の良い空間づくりにも力を入れております。定期的な清掃はもちろん、照明や音響、香りなど、五感すべてで心地よさを感じていただけるよう配慮しています。

■ スタッフからのメッセージ

私たちは日々、お客様に最高のひとときを提供するため研鑽を積んでおります。ご来店いただいたすべてのお客様に、「来て良かった」と思っていただけることが私たちの喜びです。

何かご不明な点やご要望がございましたら、どうぞお気軽にスタッフまでお声がけください。

■ 今後の展望

これからも皆様のご期待に応えられるよう、新しいサービスの開発や店舗の改善に取り組んでまいります。近日中には、さらに特別な企画も予定しております。

詳細が決まり次第、改めてお知らせさせていただきますので、どうぞご期待ください。

引き続き、変わらぬご愛顧を賜りますよう、心よりお願い申し上げます。皆様のご来店をスタッフ一同、心よりお待ちしております。
    `.trim()
    },
    {
        titleTemplates: [
            'クリスマス特別企画のご案内',
            'バレンタインデー限定コース',
            '夏季限定！涼やかな新メニュー',
            '歓送迎会プランのご紹介',
            '貸切パーティーのすすめ',
            'カップル限定特典のお知らせ',
            '誕生日サプライズサービス開始',
            'グループ割引キャンペーン',
            '平日限定お得プラン',
            '深夜タイムサービス実施中'
        ],
        summaryTemplates: [
            '大切な方との特別な時間を、当店で過ごしませんか。心を込めたおもてなしでお待ちしております。',
            '期間限定の特別メニューが登場。この時期だけの味わいをぜひお楽しみください。',
            'ご予算に応じて柔軟に対応いたします。お気軽にご相談ください。',
            'いつもとは違う、特別な演出でお客様の大切な時間をサポートいたします。',
            '少人数から大人数まで、様々なシーンに対応したプランをご用意しております。'
        ],
        contentTemplate: `
この度は当店のブログをご覧いただき、ありがとうございます。

皆様に特別なひとときをお過ごしいただくため、期間限定の企画をご用意いたしました。

■ 特別企画の内容

今回の企画は、お客様からのご要望を参考に、特別にご用意したものです。普段とは一味違う、プレミアムな体験をお楽しみいただけます。

ご予約の際に「ブログを見た」とお伝えいただければ、さらに特典をご用意しております。

■ おすすめのポイント

この企画の最大の魅力は、通常よりもゆったりとした時間をお過ごしいただけることです。お客様のペースに合わせて、心ゆくまでお楽しみください。

また、経験豊富なスタッフが、きめ細やかなサービスでおもてなしいたします。お客様お一人おひとりのニーズに合わせた対応を心がけております。

■ ご利用方法

ご利用は簡単です。お電話またはオンラインにてご予約ください。ご希望の日時、人数をお伝えいただければ、最適なプランをご提案いたします。

当日は、ご予約のお名前をスタッフにお伝えください。スムーズにご案内させていただきます。

■ 期間限定の特典

今回の企画期間中にご来店いただいたお客様には、次回ご利用いただける特別クーポンをプレゼントいたします。

さらに、お友達をご紹介いただいた場合には、紹介者様・ご紹介された方の両方に特典をご用意しております。

■ スタッフ一同より

私たちは、お客様の笑顔が何よりの励みです。一つひとつのサービスに心を込めて、最高のひとときを演出いたします。

皆様のご来店を、スタッフ一同心よりお待ちしております。特別な時間を、ぜひ当店でお過ごしください。
    `.trim()
    }
];

// ランダムなタイトル、サマリー、コンテンツを生成
function generateVariedBlogContent(index: number) {
    const templateIndex = index % blogTemplates.length;
    const template = blogTemplates[templateIndex];

    const titleIndex = Math.floor(Math.random() * template.titleTemplates.length);
    const summaryIndex = Math.floor(Math.random() * template.summaryTemplates.length);

    return {
        title: template.titleTemplates[titleIndex],
        summary: template.summaryTemplates[summaryIndex],
        content: template.contentTemplate
    };
}

async function addVariedBlogContent() {
    console.log('📝 ブログ記事のバリエーションを追加開始...\n');

    // すべてのブログを取得
    const { data: blogs, error: fetchError } = await supabase
        .from('blog')
        .select('*')
        .order('created_at', { ascending: false });

    if (fetchError) {
        console.error('❌ ブログの取得に失敗:', fetchError);
        return;
    }

    if (!blogs || blogs.length === 0) {
        console.log('⚠️ 更新対象のブログが見つかりませんでした');
        return;
    }

    console.log(`🎨 ${blogs.length}件のブログに多様なコンテンツを適用します\n`);

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < blogs.length; i++) {
        const blog = blogs[i];
        const variedContent = generateVariedBlogContent(i);

        const { error: updateError } = await supabase
            .from('blog')
            .update({
                title: variedContent.title,
                summary: variedContent.summary,
                content: variedContent.content
            })
            .eq('id', blog.id);

        if (updateError) {
            console.error(`❌ ID ${blog.id} の更新に失敗:`, updateError);
            errorCount++;
        } else {
            console.log(`✅ ID ${blog.id}:`);
            console.log(`   タイトル: "${blog.title}" → "${variedContent.title}"`);
            successCount++;
        }

        // API制限を避けるため少し待機
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log('\n📊 更新結果:');
    console.log(`  成功: ${successCount}件`);
    console.log(`  失敗: ${errorCount}件`);
    console.log('\n✨ バリエーション追加完了！');
}

// 実行
addVariedBlogContent().catch(console.error);
